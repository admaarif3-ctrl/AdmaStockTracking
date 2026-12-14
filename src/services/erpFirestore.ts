import {
  EmailAuthProvider,
  GoogleAuthProvider,
  User,
  linkWithCredential,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updatePassword,
} from 'firebase/auth';
import {
  Timestamp,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  OperationType,
  auth,
  db,
  handleFirestoreError,
  provisionEmployeeAuthUser,
} from '../lib/firebase';
import {
  ActivityLogEntry,
  Branch,
  DraftItem,
  EmployeePermissions,
  ReportLineItem,
  SubmittedReport,
  UserProfile,
} from '../types/erp';
import { ADMIN_PERMISSIONS } from '../utils/erpStore';

export const BOOTSTRAP_ADMIN_EMAIL = 'admaarif3@gmail.com';
export const EMPLOYEE_AUTH_DOMAIN = 'adma-erp.local';
export const USERNAME_REGEX = /^[a-zA-Z0-9._-]{3,40}$/;

export class AuthAccessError extends Error {
  code?: string;
  constructor(message: string, code?: string) {
    super(message);
    this.name = 'AuthAccessError';
    this.code = code;
  }
}

export function normalizeUsername(raw: string): string {
  return raw.trim().toLowerCase();
}

export function usernameToAuthEmail(rawInput: string): string {
  const cleaned = rawInput.trim().toLowerCase();
  if (cleaned.includes('@')) return cleaned;
  return `${cleaned}@${EMPLOYEE_AUTH_DOMAIN}`;
}

export function isSyntheticEmployeeEmail(email: string): boolean {
  return email.toLowerCase().endsWith(`@${EMPLOYEE_AUTH_DOMAIN}`);
}

export function mapAuthError(err: unknown): { message: string; isProviderDisabled: boolean } {
  if (err instanceof AuthAccessError) {
    return { message: err.message, isProviderDisabled: false };
  }
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';

  if (code === 'auth/operation-not-allowed' || code === 'auth/admin-restricted-operation') {
    return {
      isProviderDisabled: true,
      message:
        'Email/Password authentication is not enabled yet in Firebase Console for this project. Enable the Email/Password provider in Firebase Authentication > Sign-in method.',
    };
  }
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found' ||
    code === 'auth/invalid-email'
  ) {
    return {
      isProviderDisabled: false,
      message: 'Incorrect username/email or password.',
    };
  }
  if (code === 'auth/too-many-requests') {
    return {
      isProviderDisabled: false,
      message: 'Too many failed attempts. Please wait a moment and try again.',
    };
  }
  if (code === 'auth/email-already-in-use') {
    return {
      isProviderDisabled: false,
      message: 'This username or email address is already registered.',
    };
  }
  if (code === 'auth/weak-password') {
    return {
      isProviderDisabled: false,
      message: 'Password must be at least 6 characters long.',
    };
  }
  if (code === 'auth/requires-recent-login') {
    return {
      isProviderDisabled: false,
      message: 'For security, please sign out and sign back in before changing your password.',
    };
  }
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return {
      isProviderDisabled: false,
      message: 'Google sign-in window was closed before completing authentication.',
    };
  }
  if (code === 'auth/popup-blocked') {
    return {
      isProviderDisabled: false,
      message: 'Sign-in popup was blocked by your browser. Allow popups and try again.',
    };
  }

  return {
    isProviderDisabled: false,
    message: err instanceof Error ? err.message : 'Authentication failed. Please try again.',
  };
}

function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

function mapUserDoc(uid: string, data: Record<string, unknown>): UserProfile {
  const perms = (data.permissions as Partial<EmployeePermissions>) || {};
  return {
    uid,
    username: String(data.username || ''),
    authEmail: String(data.authEmail || ''),
    displayName: String(data.displayName || data.username || 'User'),
    role: data.role === 'admin' ? 'admin' : 'employee',
    branch: (data.branch as Branch | 'All branches') || 'Dammam',
    active: data.active === true,
    passwordResetRequired: data.passwordResetRequired === true,
    permissions: {
      viewDashboard: perms.viewDashboard === true,
      createEntries: perms.createEntries === true,
      viewReports: perms.viewReports === true,
      exportExcel: perms.exportExcel === true,
    },
    createdBy: String(data.createdBy || ''),
    createdAt: timestampToIso(data.createdAt),
    updatedAt: timestampToIso(data.updatedAt),
  };
}

export async function resolveOrClaimUserProfile(firebaseUser: User): Promise<UserProfile> {
  const userRef = doc(db, 'users', firebaseUser.uid);
  let userSnap;
  try {
    userSnap = await getDoc(userRef);
  } catch (err) {
    handleFirestoreError(err, OperationType.GET, `users/${firebaseUser.uid}`);
  }

  if (userSnap.exists()) {
    const profile = mapUserDoc(firebaseUser.uid, userSnap.data() as Record<string, unknown>);
    if (!profile.active) {
      await signOut(auth);
      throw new AuthAccessError(
        'Your account has been deactivated by the Super Admin. Please contact your administrator.',
        'account-deactivated'
      );
    }
    return profile;
  }

  // Only the designated verified bootstrap admin can claim the single Super Admin slot.
  const emailLower = (firebaseUser.email || '').toLowerCase();
  if (emailLower === BOOTSTRAP_ADMIN_EMAIL && firebaseUser.emailVerified) {
    const superAdminRef = doc(db, 'system', 'superAdmin');
    let superAdminSnap;
    try {
      superAdminSnap = await getDoc(superAdminRef);
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, 'system/superAdmin');
    }

    if (superAdminSnap.exists()) {
      await signOut(auth);
      throw new AuthAccessError(
        'A Super Admin account has already been claimed for this workspace.',
        'super-admin-already-claimed'
      );
    }

    const displayName = (firebaseUser.displayName || 'Super Admin').trim().slice(0, 80);
    const batch = writeBatch(db);
    batch.set(superAdminRef, {
      uid: firebaseUser.uid,
      email: BOOTSTRAP_ADMIN_EMAIL,
      claimedAt: serverTimestamp(),
    });
    batch.set(doc(db, 'admins', firebaseUser.uid), {
      uid: firebaseUser.uid,
      email: BOOTSTRAP_ADMIN_EMAIL,
      username: 'superadmin',
      displayName,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    batch.set(userRef, {
      uid: firebaseUser.uid,
      username: 'superadmin',
      authEmail: BOOTSTRAP_ADMIN_EMAIL,
      displayName,
      role: 'admin',
      branch: 'All branches',
      active: true,
      passwordResetRequired: false,
      permissions: ADMIN_PERMISSIONS,
      createdBy: firebaseUser.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    try {
      await batch.commit();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${firebaseUser.uid}`);
    }

    return {
      uid: firebaseUser.uid,
      username: 'superadmin',
      authEmail: BOOTSTRAP_ADMIN_EMAIL,
      displayName,
      role: 'admin',
      branch: 'All branches',
      active: true,
      passwordResetRequired: false,
      permissions: ADMIN_PERMISSIONS,
      createdBy: firebaseUser.uid,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  }

  await signOut(auth);
  throw new AuthAccessError(
    'No active ERP profile found for this account. Employees must be provisioned by the Super Admin.',
    'unauthorized-user'
  );
}

export async function signInWithUsernameOrEmail(
  usernameOrEmail: string,
  password: string
): Promise<UserProfile> {
  const trimmed = usernameOrEmail.trim();
  if (!trimmed || !password) {
    throw new AuthAccessError('Enter both your username/email and password.');
  }
  const authEmail = usernameToAuthEmail(trimmed);
  const credential = await signInWithEmailAndPassword(auth, authEmail, password);
  return resolveOrClaimUserProfile(credential.user);
}

export async function signInSuperAdminWithGoogle(): Promise<UserProfile> {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const credential = await signInWithPopup(auth, provider);
  return resolveOrClaimUserProfile(credential.user);
}

export async function logoutSession(actor?: UserProfile | null): Promise<void> {
  if (actor) {
    await logActivity(actor, 'LOGOUT', actor.username, 'Signed out of ERP session');
  }
  await signOut(auth);
}

export async function logActivity(
  actor: Pick<UserProfile, 'uid' | 'username' | 'role' | 'branch'>,
  action: string,
  target: string,
  details: string
): Promise<void> {
  const id = `L${Date.now().toString(36).toUpperCase()}${Math.random()
    .toString(36)
    .slice(2, 6)
    .toUpperCase()}`;
  try {
    await setDoc(doc(db, 'activityLogs', id), {
      id,
      actorUid: actor.uid,
      actorUsername: actor.username.slice(0, 40),
      actorRole: actor.role,
      branch: String(actor.branch).slice(0, 40),
      action: action.slice(0, 60),
      target: target.slice(0, 120),
      details: details.slice(0, 300),
      createdAt: serverTimestamp(),
    });
  } catch (err) {
    console.warn('Activity log write skipped:', err);
  }
}

export async function createEmployeeAccount(
  admin: UserProfile,
  input: {
    username: string;
    displayName: string;
    password: string;
    branch: Branch;
    permissions: EmployeePermissions;
    realEmail?: string;
    requireResetOnFirstLogin?: boolean;
  }
): Promise<UserProfile> {
  const username = normalizeUsername(input.username);
  if (!USERNAME_REGEX.test(username)) {
    throw new AuthAccessError(
      'Username must be 3-40 characters using only letters, numbers, dots, underscores, or hyphens.'
    );
  }
  if (username === 'superadmin') {
    throw new AuthAccessError('The username "superadmin" is reserved.');
  }
  if (input.password.length < 6) {
    throw new AuthAccessError('Password must be at least 6 characters.');
  }
  const displayName = input.displayName.trim().slice(0, 80);
  if (!displayName) {
    throw new AuthAccessError('Employee full name is required.');
  }

  // Prevent duplicate username collisions
  const existingSnap = await getDocs(
    query(collection(db, 'users'), where('username', '==', username), limit(1))
  );
  if (!existingSnap.empty) {
    throw new AuthAccessError(`Username "${username}" is already assigned to another account.`);
  }

  const realEmailTrimmed = (input.realEmail || '').trim().toLowerCase();
  const authEmail = realEmailTrimmed || usernameToAuthEmail(username);

  const newUid = await provisionEmployeeAuthUser(authEmail, input.password);
  const perms: EmployeePermissions = {
    viewDashboard: !!input.permissions.viewDashboard,
    createEntries: !!input.permissions.createEntries,
    viewReports: !!input.permissions.viewReports,
    exportExcel: !!input.permissions.exportExcel,
  };

  const docPayload = {
    uid: newUid,
    username,
    authEmail,
    displayName,
    role: 'employee' as const,
    branch: input.branch,
    active: true,
    passwordResetRequired: !!input.requireResetOnFirstLogin,
    permissions: perms,
    createdBy: admin.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'users', newUid), docPayload);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `users/${newUid}`);
  }

  await logActivity(
    admin,
    'EMPLOYEE_CREATED',
    username,
    `Created ${input.branch} employee (${displayName})`
  );

  return {
    uid: newUid,
    username,
    authEmail,
    displayName,
    role: 'employee',
    branch: input.branch,
    active: true,
    passwordResetRequired: !!input.requireResetOnFirstLogin,
    permissions: perms,
    createdBy: admin.uid,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

export async function updateEmployeeProfile(
  admin: UserProfile,
  target: UserProfile,
  updates: {
    displayName?: string;
    branch?: Branch;
    active?: boolean;
    passwordResetRequired?: boolean;
    permissions?: EmployeePermissions;
  },
  auditAction: string,
  auditDetails: string
): Promise<void> {
  const payload: Record<string, unknown> = {
    updatedAt: serverTimestamp(),
  };
  if (updates.displayName !== undefined) payload.displayName = updates.displayName.trim().slice(0, 80);
  if (updates.branch !== undefined) payload.branch = updates.branch;
  if (updates.active !== undefined) payload.active = updates.active;
  if (updates.passwordResetRequired !== undefined) {
    payload.passwordResetRequired = updates.passwordResetRequired;
  }
  if (updates.permissions !== undefined) {
    payload.permissions = {
      viewDashboard: !!updates.permissions.viewDashboard,
      createEntries: !!updates.permissions.createEntries,
      viewReports: !!updates.permissions.viewReports,
      exportExcel: !!updates.permissions.exportExcel,
    };
  }

  try {
    await updateDoc(doc(db, 'users', target.uid), payload);
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${target.uid}`);
  }

  await logActivity(admin, auditAction, target.username, auditDetails);
}

export async function reissueEmployeeCredentials(
  admin: UserProfile,
  oldEmployee: UserProfile,
  newUsernameRaw: string,
  newPassword: string,
  realEmail?: string
): Promise<void> {
  const newUsername = normalizeUsername(newUsernameRaw);
  if (!USERNAME_REGEX.test(newUsername)) {
    throw new AuthAccessError(
      'Username must be 3-40 characters using only letters, numbers, dots, underscores, or hyphens.'
    );
  }
  if (newPassword.length < 6) {
    throw new AuthAccessError('Temporary password must be at least 6 characters.');
  }

  const existingSnap = await getDocs(
    query(collection(db, 'users'), where('username', '==', newUsername), limit(2))
  );
  const conflict = existingSnap.docs.some((d) => d.id !== oldEmployee.uid);
  if (conflict) {
    throw new AuthAccessError(`Username "${newUsername}" is already used by another employee.`);
  }

  const realEmailTrimmed = (realEmail || '').trim().toLowerCase();
  const authEmail = realEmailTrimmed || usernameToAuthEmail(newUsername);
  const newUid = await provisionEmployeeAuthUser(authEmail, newPassword);

  const batch = writeBatch(db);
  batch.set(doc(db, 'users', newUid), {
    uid: newUid,
    username: newUsername,
    authEmail,
    displayName: oldEmployee.displayName,
    role: 'employee',
    branch: oldEmployee.branch,
    active: true,
    passwordResetRequired: true,
    permissions: oldEmployee.permissions,
    createdBy: admin.uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  batch.delete(doc(db, 'users', oldEmployee.uid));

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `users/${newUid}`);
  }

  await logActivity(
    admin,
    'CREDENTIALS_REISSUED',
    newUsername,
    `Re-issued login credentials for ${oldEmployee.displayName} (replaced ${oldEmployee.username})`
  );
}

export async function deleteEmployeeProfile(
  admin: UserProfile,
  target: UserProfile
): Promise<void> {
  try {
    await deleteDoc(doc(db, 'users', target.uid));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `users/${target.uid}`);
  }
  await logActivity(
    admin,
    'EMPLOYEE_REMOVED',
    target.username,
    `Removed employee profile for ${target.displayName} (${target.branch})`
  );
}

export async function triggerEmployeeResetEmail(
  admin: UserProfile,
  target: UserProfile
): Promise<void> {
  if (isSyntheticEmployeeEmail(target.authEmail)) {
    throw new AuthAccessError(
      'This employee uses a local username login without a real inbox. Use "Require Change on Login" or "Re-issue Credentials" instead.'
    );
  }
  await sendPasswordResetEmail(auth, target.authEmail);
  await updateDoc(doc(db, 'users', target.uid), {
    passwordResetRequired: true,
    updatedAt: serverTimestamp(),
  });
  await logActivity(
    admin,
    'PASSWORD_RESET_EMAIL',
    target.username,
    `Sent Firebase password reset email to ${target.authEmail}`
  );
}

export async function completeForcedPasswordChange(
  firebaseUser: User,
  profile: UserProfile,
  newPassword: string
): Promise<void> {
  if (newPassword.length < 6) {
    throw new AuthAccessError('New password must be at least 6 characters.');
  }
  await updatePassword(firebaseUser, newPassword);
  try {
    await updateDoc(doc(db, 'users', profile.uid), {
      passwordResetRequired: false,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${profile.uid}`);
  }
  await logActivity(
    profile,
    'PASSWORD_UPDATED',
    profile.username,
    'Completed mandatory password update'
  );
}

export async function linkOrUpdateAdminPassword(
  firebaseUser: User,
  profile: UserProfile,
  newPassword: string
): Promise<'linked' | 'updated'> {
  if (newPassword.length < 6) {
    throw new AuthAccessError('Password must be at least 6 characters.');
  }
  const hasPasswordProvider = firebaseUser.providerData.some(
    (p) => p.providerId === 'password'
  );
  if (hasPasswordProvider) {
    await updatePassword(firebaseUser, newPassword);
    await logActivity(profile, 'ADMIN_PASSWORD_UPDATED', profile.username, 'Updated Super Admin password');
    return 'updated';
  }
  if (!firebaseUser.email) {
    throw new AuthAccessError('Super Admin account email is unavailable.');
  }
  const cred = EmailAuthProvider.credential(firebaseUser.email, newPassword);
  await linkWithCredential(firebaseUser, cred);
  await logActivity(
    profile,
    'ADMIN_PASSWORD_LINKED',
    profile.username,
    'Enabled email/password sign-in for Super Admin account'
  );
  return 'linked';
}

export async function updateAdminDisplayProfile(
  admin: UserProfile,
  displayName: string
): Promise<void> {
  const cleanName = displayName.trim().slice(0, 80);
  if (!cleanName) {
    throw new AuthAccessError('Display name cannot be empty.');
  }
  const batch = writeBatch(db);
  batch.update(doc(db, 'users', admin.uid), {
    displayName: cleanName,
    updatedAt: serverTimestamp(),
  });
  batch.update(doc(db, 'admins', admin.uid), {
    displayName: cleanName,
    updatedAt: serverTimestamp(),
  });
  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `users/${admin.uid}`);
  }
  await logActivity(admin, 'ADMIN_PROFILE_UPDATED', admin.username, `Updated display name to ${cleanName}`);
}

// -----------------------------------------------------------------------------
// Drafts & Submitted Reports (Firestore-backed with Role/Branch Scoping)
// -----------------------------------------------------------------------------

export function subscribeDrafts(
  session: UserProfile,
  onData: (drafts: Record<string, DraftItem>) => void
): () => void {
  const canRead =
    session.role === 'admin' || (session.role === 'employee' && session.permissions.createEntries);
  if (!canRead) {
    onData({});
    return () => {};
  }

  const q =
    session.role === 'admin'
      ? query(collection(db, 'drafts'), limit(250))
      : query(
          collection(db, 'drafts'),
          where('branch', '==', session.branch),
          limit(250)
        );

  return onSnapshot(
    q,
    (snapshot) => {
      const next: Record<string, DraftItem> = {};
      snapshot.docs.forEach((docSnap) => {
        const d = docSnap.data();
        next[docSnap.id] = {
          id: docSnap.id,
          branch: d.branch as Branch,
          category: d.category,
          productCode: String(d.productCode || ''),
          productName: String(d.productName || ''),
          cost: Number(d.cost || 0),
          pack: d.pack === null || d.pack === undefined ? null : Number(d.pack),
          unit: String(d.unit || ''),
          ctn: Number(d.ctn || 0),
          loose: Number(d.loose || 0),
          expiry: String(d.expiry || ''),
          remarks: String(d.remarks || ''),
          preparedBy: String(d.preparedBy || ''),
          createdByUid: String(d.createdByUid || ''),
          createdAt: timestampToIso(d.createdAt),
          updatedAt: timestampToIso(d.updatedAt),
        };
      });
      onData(next);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'drafts')
  );
}

export function subscribeReports(
  session: UserProfile,
  onData: (reports: Record<string, SubmittedReport>) => void
): () => void {
  const canRead =
    session.role === 'admin' ||
    session.permissions.viewReports ||
    session.permissions.viewDashboard;
  if (!canRead) {
    onData({});
    return () => {};
  }

  const q =
    session.role === 'admin'
      ? query(collection(db, 'reports'), orderBy('submittedAt', 'desc'), limit(250))
      : query(
          collection(db, 'reports'),
          where('branch', '==', session.branch),
          limit(250)
        );

  return onSnapshot(
    q,
    (snapshot) => {
      const next: Record<string, SubmittedReport> = {};
      snapshot.docs.forEach((docSnap) => {
        const d = docSnap.data();
        next[docSnap.id] = {
          id: docSnap.id,
          branch: d.branch as Branch,
          preparedBy: String(d.preparedBy || ''),
          submittedByUid: String(d.submittedByUid || ''),
          submittedAt: String(d.submittedAt || ''),
          editedAt: d.editedAt ? String(d.editedAt) : undefined,
          status: String(d.status || 'Submitted'),
          items: Array.isArray(d.items) ? (d.items as ReportLineItem[]) : [],
          createdAt: timestampToIso(d.createdAt),
          updatedAt: timestampToIso(d.updatedAt),
        };
      });
      onData(next);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'reports')
  );
}

export function subscribeEmployees(
  session: UserProfile,
  onData: (employees: UserProfile[]) => void
): () => void {
  if (session.role !== 'admin') {
    onData([]);
    return () => {};
  }

  const q = query(collection(db, 'users'), limit(150));
  return onSnapshot(
    q,
    (snapshot) => {
      const list = snapshot.docs
        .map((docSnap) => mapUserDoc(docSnap.id, docSnap.data() as Record<string, unknown>))
        .filter((u) => u.role === 'employee')
        .sort((a, b) => a.username.localeCompare(b.username));
      onData(list);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'users')
  );
}

export function subscribeActivityLogs(
  session: UserProfile,
  onData: (logs: ActivityLogEntry[]) => void
): () => void {
  if (session.role !== 'admin') {
    onData([]);
    return () => {};
  }

  const q = query(
    collection(db, 'activityLogs'),
    orderBy('createdAt', 'desc'),
    limit(200)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const logs: ActivityLogEntry[] = snapshot.docs.map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          actorUid: String(d.actorUid || ''),
          actorUsername: String(d.actorUsername || ''),
          actorRole: d.actorRole === 'admin' ? 'admin' : 'employee',
          branch: String(d.branch || ''),
          action: String(d.action || ''),
          target: String(d.target || ''),
          details: String(d.details || ''),
          createdAt: timestampToIso(d.createdAt),
        };
      });
      onData(logs);
    },
    (err) => handleFirestoreError(err, OperationType.LIST, 'activityLogs')
  );
}

export async function addDraftItem(session: UserProfile, item: DraftItem): Promise<void> {
  try {
    await setDoc(doc(db, 'drafts', item.id), {
      id: item.id,
      branch: item.branch,
      category: item.category,
      productCode: item.productCode.slice(0, 60),
      productName: item.productName.slice(0, 240),
      cost: Number(item.cost || 0),
      pack: item.pack === null ? null : Number(item.pack),
      unit: (item.unit || '').slice(0, 40),
      ctn: Number(item.ctn || 0),
      loose: Number(item.loose || 0),
      expiry: item.expiry.slice(0, 20),
      remarks: (item.remarks || '').slice(0, 300),
      preparedBy: (item.preparedBy || session.displayName).slice(0, 80),
      createdByUid: session.uid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, `drafts/${item.id}`);
  }
  await logActivity(
    session,
    'DRAFT_ITEM_ADDED',
    item.productCode,
    `Added ${item.ctn} CTN / ${item.loose} loose (${item.category}) to ${item.branch} draft`
  );
}

export async function updateDraftItem(
  draftId: string,
  field: 'ctn' | 'loose' | 'expiry' | 'remarks',
  value: string | number
): Promise<void> {
  const cleanVal =
    field === 'remarks'
      ? String(value).slice(0, 300)
      : field === 'expiry'
      ? String(value).slice(0, 20)
      : Math.max(0, Number(value) || 0);
  try {
    await updateDoc(doc(db, 'drafts', draftId), {
      [field]: cleanVal,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `drafts/${draftId}`);
  }
}

export async function removeDraftItem(session: UserProfile, item: DraftItem): Promise<void> {
  try {
    await deleteDoc(doc(db, 'drafts', item.id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `drafts/${item.id}`);
  }
  await logActivity(
    session,
    'DRAFT_ITEM_REMOVED',
    item.productCode,
    `Removed ${item.productName.slice(0, 80)} from ${item.branch} draft`
  );
}

export async function submitBranchReport(
  session: UserProfile,
  draftItems: DraftItem[]
): Promise<string> {
  if (draftItems.length === 0) {
    throw new Error('Cannot submit an empty draft report.');
  }
  if (draftItems.length > 200) {
    throw new Error('A single report cannot exceed 200 line items.');
  }

  const reportId = `R${Date.now().toString(36).toUpperCase()}`;
  const submittedAt = new Date().toISOString();
  const preparedBy = (draftItems[0].preparedBy || session.displayName || session.username).slice(
    0,
    80
  );
  const items: ReportLineItem[] = draftItems.map((d) => ({
    id: d.id,
    category: d.category,
    productCode: d.productCode,
    productName: d.productName,
    cost: d.cost,
    pack: d.pack,
    unit: d.unit,
    ctn: d.ctn,
    loose: d.loose,
    expiry: d.expiry,
    remarks: d.remarks,
  }));

  const batch = writeBatch(db);
  batch.set(doc(db, 'reports', reportId), {
    id: reportId,
    branch: session.branch,
    preparedBy,
    submittedByUid: session.uid,
    submittedAt,
    status: 'Submitted',
    items,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  draftItems.forEach((d) => {
    batch.delete(doc(db, 'drafts', d.id));
  });

  try {
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, `reports/${reportId}`);
  }

  await logActivity(
    session,
    'REPORT_SUBMITTED',
    reportId,
    `Submitted ${session.branch} stock report with ${items.length} line item(s)`
  );

  return reportId;
}

export async function updateSubmittedReportItems(
  admin: UserProfile,
  report: SubmittedReport,
  nextItems: ReportLineItem[],
  summaryNote?: string
): Promise<void> {
  if (nextItems.length < 1) {
    throw new Error('A submitted report must contain at least one item. Delete the report instead.');
  }
  try {
    await updateDoc(doc(db, 'reports', report.id), {
      items: nextItems,
      editedAt: new Date().toISOString(),
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, `reports/${report.id}`);
  }
  await logActivity(
    admin,
    'REPORT_EDITED',
    report.id,
    summaryNote || `Edited items in ${report.branch} report ${report.id}`
  );
}

export async function deleteSubmittedReport(
  admin: UserProfile,
  report: SubmittedReport
): Promise<void> {
  try {
    await deleteDoc(doc(db, 'reports', report.id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, `reports/${report.id}`);
  }
  await logActivity(
    admin,
    'REPORT_DELETED',
    report.id,
    `Deleted ${report.branch} report ${report.id} (${report.items.length} items)`
  );
}
