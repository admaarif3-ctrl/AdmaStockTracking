# Firestore Security Specification (RBAC & ERP Integrity)

## 1. Data Invariants
1. **Single Super Admin**: At most one Super Admin document can ever be claimed (`system/superAdmin` + `admins/{uid}` + `users/{uid}` created atomically). No employee can ever create or promote an admin role.
2. **Zero Self-Registration**: Unauthenticated callers have zero read/write access. Employees cannot create `users/{uid}` documents or modify their own `role`, `active`, `branch`, `username`, or `permissions`.
3. **Active & Permission Gate**: Deactivated employees (`active == false`) or employees lacking the specific permission flag (`createEntries`, `viewReports`, `viewDashboard`) are denied at the database layer.
4. **Branch Isolation**: Employees can read/write `drafts` and read/create `reports` strictly for their assigned `branch`. Cross-branch reads and list queries are denied.
5. **Terminal Report Locking**: Submitted reports (`status == 'Submitted'`) are immutable for employees; only the Super Admin may update or delete submitted reports.
6. **Audit Trail Integrity**: `activityLogs` are append-only (`update, delete: if false`), readable only by the Super Admin, and employee-created logs must match `actorUid == request.auth.uid`, `actorRole == 'employee'`, and `branch == userDoc().branch`.

## 2. Adversarial Payloads ("Dirty Dozen")
1. **Unauthenticated read on `users/{uid}`** -> `PERMISSION_DENIED`
2. **Employee self-signup (`create /users/{ownUid}` with `role: 'employee'`)** -> `PERMISSION_DENIED`
3. **Privilege escalation (`update /users/{ownUid}` setting `role: 'admin'` or `permissions.exportExcel: true`)** -> `PERMISSION_DENIED`
4. **Second Super Admin claim (`create /system/superAdmin` when already exists)** -> `PERMISSION_DENIED`
5. **Email spoofing (`create /system/superAdmin` with `email_verified == false`)** -> `PERMISSION_DENIED`
6. **Cross-user PII read (`get /users/{otherUid}` as employee)** -> `PERMISSION_DENIED`
7. **Employee listing users (`list /users` as employee)** -> `PERMISSION_DENIED`
8. **Deactivated employee creating draft (`create /drafts/{id}` when `active == false`)** -> `PERMISSION_DENIED`
9. **Cross-branch report read (`list /reports` for `Qaseem` by `Dammam` employee)** -> `PERMISSION_DENIED`
10. **Employee modifying submitted report (`update /reports/{id}` as employee)** -> `PERMISSION_DENIED`
11. **Shadow ghost field injection (`create /drafts/{id}` with extra `isVerified: true`)** -> `PERMISSION_DENIED`
12. **Client timestamp forgery (`create /activityLogs/{id}` with `createdAt != request.time`)** -> `PERMISSION_DENIED`
