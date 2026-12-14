export interface Product {
  code: string;
  name: string;
  cost: number;
  pack: number | null;
  unit: string;
}

export const PRODUCTS: Product[] = [
  {
    "code": "AA0120",
    "name": "[AA0120] CHILLI P. MHR 200 G 48 PKT مسحوق الفلفل الأحمر 200  جرام 48  حبة",
    "cost": 295.83,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA013",
    "name": "[AA013] CHILLI P. MHR 1000 G 18 PKT مسحوق الفلفل الأحمر 1000  جرام 18  حبة",
    "cost": 0,
    "pack": 18,
    "unit": "PKT"
  },
  {
    "code": "AA0140",
    "name": "[AA0140] CHILLI P. MHR 400 G 36 PKT مسحوق الفلفل الأحمر 400  جرام 36  حبة",
    "cost": 392.83,
    "pack": 36,
    "unit": "PKT"
  },
  {
    "code": "AA0220",
    "name": "[AA0220] CORIANDER MHR 200 G 48 PKT مسحوق الكزبرة 200  جرام 48  حبة",
    "cost": 194.62,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA0240",
    "name": "[AA0240] CORIANDER MHR 400 G 36 PKT مسحوق الكزبرة 400  جرام 36  حبة",
    "cost": 264.74,
    "pack": 36,
    "unit": "PKT"
  },
  {
    "code": "AA0320",
    "name": "[AA0320] CURRY P. MHR 200 G 48 PKT مسحوق الكري 200  جرام 48  حبة",
    "cost": 259.76,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA0330",
    "name": "[AA0330] CURRY P. MHR 200 G 2x24 PKT (1+1) مسحوق الكري 200  جرام 24  حبة",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA033",
    "name": "[AA033] CURRY P. MHR 1000 G 18 PKT مسحوق الكري 1000  جرام 18  حبة",
    "cost": 383.12,
    "pack": 18,
    "unit": "PKT"
  },
  {
    "code": "AA0340",
    "name": "[AA0340] CURRY P. MHR 400 G 36 PKT مسحوق الكري 400  جرام 36  حبة",
    "cost": 334.86,
    "pack": 36,
    "unit": "PKT"
  },
  {
    "code": "AA0410",
    "name": "[AA0410] TURMERIC P. MHR 100 G 48 PKT مسحوق الكركم 100  جرام 48  حبة",
    "cost": 97.92,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA0420",
    "name": "[AA0420] TURMERIC P. MHR 200 G 48 PKT مسحوق الكركم 200  جرام 48  حبة",
    "cost": 156.94,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA043",
    "name": "[AA043] TURMERIC P. MHR 1000 G 18 PKT مسحوق الكركم 1000  جرام 18  حبة",
    "cost": 0,
    "pack": 18,
    "unit": "PKT"
  },
  {
    "code": "AA0440",
    "name": "[AA0440] TURMERIC P. MHR 400 G 36 PKT مسحوق الكركم 400  جرام 36  حبة",
    "cost": 229.42,
    "pack": 36,
    "unit": "PKT"
  },
  {
    "code": "AA0510",
    "name": "[AA0510] CUMMIN P. MHR 100 G 48 PKT مسحوق كمون 100  جرام 48  حبة",
    "cost": 249.39,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA0520",
    "name": "[AA0520] CUMMIN P. MHR 200 G 48 PKT مسحوق كمون 200  جرام 48  حبة",
    "cost": 419.87,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA0610",
    "name": "[AA0610] BLACK PEP. P MHR 100 G 48 PKT مسحوق الفلفل الأسود 100  جرام 48  حبة",
    "cost": 244.06,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA0710",
    "name": "[AA0710] GINGER P. MHR 100 G 48 PKT مسحوق الزنجبيل 100  جرام 48  حبة",
    "cost": 164.87,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA0810",
    "name": "[AA0810] GARLIC P. MHR 100 G 48 PKT مسحوق الثوم 100  جرام 48  حبة",
    "cost": 144.63,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA0910",
    "name": "[AA0910] GARAM MSLA P. MHR 100G 48PKT مسحوق الحارة 100  جرام 48  حبة",
    "cost": 283.89,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA1350",
    "name": "[AA1350] CHAAT MSLA MHR 50G 48PKT مسحوق بهارات قطعات الفواكة مع الحمص 50  جرام 48  حبة",
    "cost": 133.46,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA1450",
    "name": "[AA1450] KASURI MATHI MHR 50G 48PKT ورق حلبة القصوري 50  جرام 48  حبة",
    "cost": 93.51,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA201",
    "name": "[AA201] NIHARI MSLA MHR 120 G 48 PKT مسحوق بهارات الشوربة اللحم (نهاري) 120  جرام 48  حبة",
    "cost": 177.27,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA205",
    "name": "[AA205] NIHARI MSLA MHR 60 G 48 PKT مسحوق بهارات الشوربة اللحم (نهاري) 60  جرام 48  حبة",
    "cost": 132.69,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA221",
    "name": "[AA221] BIRYANI MSLA MHR 110 G 48 PKT مسحوق بهارات البرياني48*110  جرام",
    "cost": 200.64,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA224",
    "name": "[AA224] BEEF/MUTTON BIRYANI MSLA MHR 60 G 48 PKT مسحوق بهارات البرياني48*60  جرام",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA225",
    "name": "[AA225] BIRYANI MSLA MHR 55 G 48 PKT مسحوق بهارات البرياني 55  جرام",
    "cost": 142.52,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA226",
    "name": "[AA226] BIRYANI MSLA MHR 55 G 2x24 PKT (1+1) مسحوق بهارات البرياني 55  جرام",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA227",
    "name": "[AA227] HYDERABABDI BIRYANI MSLA MHR 50 G 48 PKT مسحوق بهارات حيدر أباد البرياني 50  جرام",
    "cost": 133.72,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA245",
    "name": "[AA245] TIKKA MSLA MHR 50G 48 PKT مسحوق بهارات التكا 50  حرام 48  حبة",
    "cost": 123.29,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA265",
    "name": "[AA265] VEGETABLE MSLA M 50G 48PKT مسحوق بهارات للخضار 50  جرام 48  حبة",
    "cost": 129.3,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA285",
    "name": "[AA285] PAYA MSLA MHR 50 G 48 PKT مسحوق الكوارع  50  جرام 48  حبة",
    "cost": 126.88,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA301",
    "name": "[AA301] FISH MSLA MHR 100 G 48 PKT مسحوق  السمك  100  جرام 48  حبة",
    "cost": 178.91,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA305",
    "name": "[AA305] FISH MSLA MHR 50 G 48 PKT مسحوق خلطة بهارات السمك المقلبى وصفة المزيج 50  جرام 48  حبة",
    "cost": 137.04,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA325",
    "name": "[AA325] SEEKH KABAB MSLA 50G 48PKT مسحوق بهارات السيخ الكباب 50  جرام 48  حبة",
    "cost": 127.34,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA341",
    "name": "[AA341] CHICKEN/MUTTON MSLA MHR 100G 48 PKT مسحوق  الدجاج لحم 100  جرام 48  حبة",
    "cost": 166.16,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA345",
    "name": "[AA345] CHICKEN MSLA MHR 50G 48 PKT مسحوق بهارات الدجاج 50  جرام",
    "cost": 127.73,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA346",
    "name": "[AA346] CHICKEN ANGARA MSLA MHR 50G 48 PKT مسحوق بهارات أنجارا الدجاج 50  جرام",
    "cost": 133.73,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA365",
    "name": "[AA365] TANDORI MSLA MHR 50G 48PKT مسحوق بهارات التنور  50  جرام",
    "cost": 127.3,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA385",
    "name": "[AA385] KOFTA MSLA MHR 50 G 48 PKT مسحوق بهارات لإدام اللحم المفروم  بشكل مدور (كوفتة) 50  جرام 48  حبة",
    "cost": 132.95,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA405",
    "name": "[AA405] SHAMI KABAB MSLA 50G 48PKT مسحوق بهارات الكباب الشامى 50  جرام 48  حبة",
    "cost": 127.8,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA406",
    "name": "[AA406] BOMBAY DAAL GOSHT MASALA MHR 50G 48PKT مهران بومباي دال جوشت ماسالا 50  جرام 48  حبة",
    "cost": 133.74,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA421",
    "name": "[AA421] QURMA MSLA MHR 100 G 48 PKT مسحوق بهارات لإدام اللحم بالزبادي 100  جرام 48  حبة",
    "cost": 165.86,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA425",
    "name": "[AA425] QURMA MSLA MHR 50 G 48 PKT مسحوق بهارات  اللحم بالزبادي 50  جرام",
    "cost": 127.81,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA445",
    "name": "[AA445] QUEEMA MSLA MHR 50G 48PKT مسحوق بهارات القيمة 50  جرام 48  حبة",
    "cost": 128.91,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA465",
    "name": "[AA465] HALEEM MSLA MHR 50G 48PKT مسحوق بهارات الطبخ الحليم 50  جرام 48  حبة",
    "cost": 127.44,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA482",
    "name": "[AA482] SINDHI BIRYANI MSLA 60G 48PKT مسحوق بهارات برياني سندهي 60  ج",
    "cost": 132.74,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA483",
    "name": "[AA483] SINDHI BIRYANI MSLA 120G 48PKT مسحوق  برياني سندهي 120  جرام",
    "cost": 196.15,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA501",
    "name": "[AA501] KRAHI GOSHT MSLA 100 G 48 PKT مسحوق بهارات لإدام اللحم مع مرقة الطماطم",
    "cost": 165.77,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA505",
    "name": "[AA505] KRAHI GOSHT MSLA 50 G 48 PKT مسحوق بهارات لإدام اللحم مع مرقة الطماطم",
    "cost": 128.11,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA521",
    "name": "[AA521] ACHAR GOSHT MSLA 100 G 48 PKT مسحوق بهارات لمخلل اللحم 100  جرام 48  حبة",
    "cost": 166,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA525",
    "name": "[AA525] ACHAR GOSHT MSLA 50 G 48 PKT مسحوق بهارات لمخلل اللحم 50  جرام 48  حبة",
    "cost": 127.47,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA545",
    "name": "[AA545] CHAPLI KABAB MSLA 50G 48PKT مسحوق بهارات الكباب الشبلى 50  جرام 48  حبة",
    "cost": 131.12,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA565",
    "name": "[AA565] CHOLE MSLA MHR 50G 48 PKT مسحوق بهارات لإدام الحمص 50  جرام 48  حبة",
    "cost": 127.29,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA585",
    "name": "[AA585] PULAO BIRYANI MSLA 50G 48PKT مسحوق بريانى بلاؤ 50  جرام 48  حبة",
    "cost": 128.66,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA604",
    "name": "[AA604] BOMBAY BIRYANI MSLA 65G 2x24 PKT (1+1) بهارات البريانى بومبائي 65  جرام",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA605",
    "name": "[AA605] BOMBAY BIRYANI MSLA 120 G 48 PKT مسحوق بهارات البريانى بومبائي",
    "cost": 196.7,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA606",
    "name": "[AA606] BOMBAY BIRYANI MSLA 60 G 48 PKT بهارات البريانى بومبائي 60  جرام",
    "cost": 131,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA701",
    "name": "[AA701] SAUDI KABSA MSLA MHR 100G 48PKT بهارات كبسة سعودى 100  جرام",
    "cost": 164.65,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA702",
    "name": "[AA702] SAUDI KABSA MSLA MHR 200G 48PKT بهارات كبسة سعودى",
    "cost": 249.14,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA704",
    "name": "[AA704] SAUDI KABSA MSLA MHR 400G 36PKT بهارات كبسة سعودى 400  جرام",
    "cost": 0,
    "pack": 36,
    "unit": "PKT"
  },
  {
    "code": "AA741",
    "name": "[AA741] KHEER MIX MHR 180G 48 PKT مزيج المهلبية 180  جرام 48  حبة",
    "cost": 132.07,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA742",
    "name": "[AA742] KHEER MIX 180+ALMOND KHEER 155G 2x24 PKT (1+1) المهلبية مزيج 180  جرام + اللوزمع المهلبية مزيج 155  جرام 24 * 2  حبه",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA751",
    "name": "[AA751] KHEER MIX (PISTACHO) 155G 48 PKT الرز بالحليب مع الفستق 155  جرام 48  حبة",
    "cost": 119.65,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA761",
    "name": "[AA761] KHEER MIX (ALMOND) 155G 48 PKT الرز بالحليب مع اللوز 155  جرام 48  حبة",
    "cost": 138.11,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA771",
    "name": "[AA771] FIRNI MIX MHR 180G 48 PKT مزيج المهلبية 180  جرام 48  حبة",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA781",
    "name": "[AA781] KHEER MIX (ZAFRAN) 155G 48 PKT الرز بالحليب مع الزعفران مشكل",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA801",
    "name": "[AA801] SHEER KHURMA MIX MHR 160G 48PKT الشعرية مشكل مح الحليب و التمر",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA802",
    "name": "[AA802] DOODH DULARI  MIX 225G 48PKT دولارى ميكس 225  جم",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA803",
    "name": "[AA803] SHAHI TUKRA MIX 180G 48PKT شا تكرا ميكس 180  جم",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AA804",
    "name": "[AA804] JELLY FALOODA MIX 235G 48PKT جلى فالودا ميكس 235  جم",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AAB013",
    "name": "[AAB013] CHILLI P. MHR 250G 12 BTLS مسحوق فلفل أحمر",
    "cost": 95.91,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB015",
    "name": "[AAB015] CHILLI CRUSHED 12 X 200 G فلفل مجروش",
    "cost": 121.97,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB016",
    "name": "[AAB016] RED CHILLI CRUSHED 12 X 60 G فلفل مجروش",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB019",
    "name": "[AAB019] CORIANDER PDR MHR 200 G 12 BTLS مسحوق الكزبرة  200  جرام",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB025",
    "name": "[AAB025] CORIANDER PDR MHR 250G 12BTLS مسحوق الكزبرة",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB031",
    "name": "[AAB031] CURRY P. MHR 125G 12 BTLS مسحوق بهارات كرى",
    "cost": 58,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB033",
    "name": "[AAB033] CURRY P. MHR 250G 12 BTLS مسحوق بهارات كاري",
    "cost": 93.57,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB035",
    "name": "[AAB035] CURRY PDR MILD 12 X 250 G مسحوق بهارات الكاري خفيف",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB043",
    "name": "[AAB043] TURMERIC P. MHR 250G 12 BTLS مسحوق الكركم",
    "cost": 86.28,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB053",
    "name": "[AAB053] CUMMIN SEED MHR 250G 12 BTLS مسحوق كمون",
    "cost": 112.95,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB062",
    "name": "[AAB062] BLACK PEP. WHOLE MHR 100G 12 BTLS (GRINDER) مسحوف فلفل أسود",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB063",
    "name": "[AAB063] BLACK PEP. MHR 250G 12 BTLS مسحوق فلفل أسود",
    "cost": 136.07,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB065",
    "name": "[AAB065] CRUSHED BLACK PEPPER 12 X 250 G فلفل أسود مجروش",
    "cost": 146.4,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB074",
    "name": "[AAB074] GINGER PDR MHR 150G 12BTLS مسحوق الزنجبيل",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB083",
    "name": "[AAB083] GARLIC P .MHR 250G 12 BTLS مسحوق الثوم",
    "cost": 67.77,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB091",
    "name": "[AAB091] GARAM MSLA MHR 100G 12 BTLS مسحوق بهارات مشكلة",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB093",
    "name": "[AAB093] GARAM MSLA MHR 250G 12 BTLS مسحوق بهارات مشكلة",
    "cost": 111.62,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB223",
    "name": "[AAB223] BIRYANI MSLA MHR 250G 12 BTLS مسحوق بهارات بريانى",
    "cost": 122.69,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB225",
    "name": "[AAB225] BIRYANI MSLA PDR. MHR 125G 12 BTLS مسحوق بهارات البرياني  125  جرام",
    "cost": 62.06,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB305",
    "name": "[AAB305] FISH MASALA MILD 12 X 250 G مسحوق بهارات السمك عربي",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB306",
    "name": "[AAB306] FISH MASALA PDR MHR 250G 12BTLS مسحوق بهارات السمك",
    "cost": 118.08,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB325",
    "name": "[AAB325] KABAB SPICE 12 X 250 G مسحوق بهارات الكباب",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB345",
    "name": "[AAB345] CHICKEN SPICE MILD MHR 12 X 250 G مسحوق بهارات الدجاج خفيف",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB363",
    "name": "[AAB363] TANDORI MSLA MHR 250G 12BTLS مسحوق بهارات التنور (تندوري) 250  جرام",
    "cost": 112.05,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB365",
    "name": "[AAB365] TANDORI MSLA MILD 12 X 250 G مسحوق بهارات تندوري خفيف",
    "cost": 168,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB475",
    "name": "[AAB475] BROASTED SPICE 12 X 280 G مسحوق بهارات القلي",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB505",
    "name": "[AAB505] MEAT MASALA 12 X 250 G مسحوق بهارات اللحم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB575",
    "name": "[AAB575] BROASTED SPICE MHR 240G 12BTLS بروستيد اسيائس 240",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB655",
    "name": "[AAB655] ONION POWDER 12 X 250 G مسحوق البصل",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB665",
    "name": "[AAB665] ONION POWDER MHR 200 G 12 BTLS مسحوق البصل",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB675",
    "name": "[AAB675] SAMBOSA SPICE 12 X 250 G مسحوق بهارات السمبوسة",
    "cost": 134.72,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB751",
    "name": "[AAB751] WHITE PEPPER PDR 12 X 100 G مسحوق فلفل أبيض",
    "cost": 71.89,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB761",
    "name": "[AAB761] SAUDI KABSA MASLA PDR. 12 X 100 G مسحوق بهارات الكبسة السعودية",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB762",
    "name": "[AAB762] SEVEN SPICE PDR. 12 X 100 G مسحوق بهارات عربية 100",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB763",
    "name": "[AAB763] ARABIAN SEVEN SPICE 12 X 250 G مسحوق بهارات عربية",
    "cost": 161.51,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB764",
    "name": "[AAB764] ARABIANSPICE PDR. 12 X 100 G مسحوق بهارات عربية",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB765",
    "name": "[AAB765] SAUDI KABSA SPICE 12 X 250 G مسحوق بهارات الكبسة السعودية",
    "cost": 137.09,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB811",
    "name": "[AAB811] SUMAK POWDER 60G 12 BTLS مسحوق سماق",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB821",
    "name": "[AAB821] PAPRIKA POWDER 100G X 12BTLS مسحوق البابريكا",
    "cost": 67.58,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB843",
    "name": "[AAB843] B B Q SPICES  12 X 125 G مسحوق بهارات بار بى كيو 125",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB845",
    "name": "[AAB845] B B Q SPICES  12 X 250 G مسحوق بهارات بار بى كيو",
    "cost": 122.18,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB851",
    "name": "[AAB851] CINNAMON POWDER MHR 12 X 100G مسحوق قرفة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB855",
    "name": "[AAB855] CINAMON POWDER 12 X 250 G مسحوق قرفة",
    "cost": 140.8,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB901",
    "name": "[AAB901] BASIL MHR 22G X 12 BTLS ريحان",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB902",
    "name": "[AAB902] OREGANO MHR 22G X 12 BTL مردقوش",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AAB903",
    "name": "[AAB903] THYME MHR 22G X 12 BTL زعتر",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AAB925",
    "name": "[AAB925] CARDAMON GREEN PDR 12 X 250 G مسحوق الهيل الاخضر",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB935",
    "name": "[AAB935] SHAWRAMA SPICE PDR. 12 X 250G مسحوق بهارات شاورما 250  جرام",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB945",
    "name": "[AAB945] SOUP SPICE 12 X 250 G مسحوق بهارات شوربة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAB955",
    "name": "[AAB955] CINAMON PDR MHR 200G 12BTLS مسحوق قرفة",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AAB975",
    "name": "[AAB975] BLACK LEMON PDR 12 X 250 G مسحوق ليمون أسود",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AAF001",
    "name": "[AAF001] CRISPY FRIED ONION 400 GM * 24 PKTS بصل مقلي مقرمش",
    "cost": 108,
    "pack": 24,
    "unit": "PKTS"
  },
  {
    "code": "AAP040",
    "name": "[AAP040] TURMERIC POWDER MHR 100G 24 PKT مسحوق الكركم 100  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAP0510",
    "name": "[AAP0510] CUMMIN PDR MHR 100G 24 PKT مسحوق الكمون 100  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAP0610",
    "name": "[AAP0610] BLACK PEP. PDR MHR 100G 24 PKT مسحوق الفلفل الاسود 100  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAP761",
    "name": "[AAP761] KABSA RICE SPICES MHR 100G 24PKT بهارات الكبسة 100  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW010",
    "name": "[AAPW010] CHILLI CRUSHED MHR 100G 24 PKT فلفل أحمر مجروش 100  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW020",
    "name": "[AAPW020] CORRIANDER WHOLE MHR 100G 24 PKT حبوب الكزبرة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW050",
    "name": "[AAPW050] CUMMIN WHOLE MHR 100G 24 PKT الكمون 100  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW060",
    "name": "[AAPW060] BLACK PEP. WHOLE M 100G 24 PKT حبوب الفلفل الأسود 100  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW090",
    "name": "[AAPW090] GARAM MSLA WHOLE MHR 100G 24PKT بهارات مشكلة 100  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW10",
    "name": "[AAPW10] FENNEL SEED MHR 100G 24 PKT شمار 100  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW820",
    "name": "[AAPW820] FENU GREEK SEED MHR 100G 24 PKT حبوب الحلبة 100  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW830",
    "name": "[AAPW830] KALONJI MEHRAN 100 G 24 PKT الحبة السوداء 100  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW850",
    "name": "[AAPW850] CINAMON WHOLE MHR 100G 24 PKT سينامون كاملة 100  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW860",
    "name": "[AAPW860] CLOVES WHOLE MHR 50G 24 PKT قرنفل 50  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW880",
    "name": "[AAPW880] BAY LEAVES MHRN 10 G 24 PKT ورق الغار 10  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW910",
    "name": "[AAPW910] MUSTARD SEED MHR 100G 24 PKT حبوب الخردل 100  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW920",
    "name": "[AAPW920] CARDAMON GREEN MHR 50G 24PKT هيل أخضر 50  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AAPW950",
    "name": "[AAPW950] CARDAMON BROWN MHR 50G 24 PKT هيل أسمر 50  جرام 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AG01",
    "name": "[AG01] JAM-E-SHIRIN 800 ML 12BTL جام شيرين 800  ملي لتر",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AG07",
    "name": "[AG07] ROOH AFZA 800 ML 12 BTL روح افزا 800  ملي لتر",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AG100",
    "name": "[AG100] SAT ISABGOL (MARHABA) 120 BOX * 50 GMS اسبغول (مرحبا) 50  جرام",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AG101",
    "name": "[AG101] SAT ISABGOL (MARHABA) 72 BTLS * 95 GMS اسبغول (مرحبا) 95  جرام",
    "cost": 0,
    "pack": 72,
    "unit": "BTLS"
  },
  {
    "code": "AG102",
    "name": "[AG102] SAT ISABGOL (MARHABA) 50 BTLS * 150 GMS اسبغول (مرحبا) 150  جرام",
    "cost": 0,
    "pack": 50,
    "unit": "BTLS"
  },
  {
    "code": "AG44",
    "name": "[AG44] FISH TUNA LIGHT MEAT CHUNKS IN OIL 185 GM * 48 TIN سمك تونة لحم خفيف قطع في الزيت",
    "cost": 125.72,
    "pack": 48,
    "unit": "TIN"
  },
  {
    "code": "AG50",
    "name": "[AG50] ADMA TEA PREMIX CARDAMON (20 GM * 10 SACHET) x 12 PKTS أدما شاي بريمكس هيل",
    "cost": 0,
    "pack": 12,
    "unit": "PKTS"
  },
  {
    "code": "AG51",
    "name": "[AG51] ADMA TEA PREMIX SAFFRON (20 GM * 10 SACHET) x 12 PKTS أدما شاي بريميكس زعفران",
    "cost": 0,
    "pack": 12,
    "unit": "PKTS"
  },
  {
    "code": "AG52",
    "name": "[AG52] ADMA TEA PREMIX ADANI (20 GM * 10 SACHET) x 12 PKTS أدما شاي بريمكس آداني",
    "cost": 0,
    "pack": 12,
    "unit": "PKTS"
  },
  {
    "code": "AG54",
    "name": "[AG54] ADMA TEA PREMIX GINGER (20 GM * 10 SACHET) x 12 PKTS أدما شاي بريمكس زنجبيل",
    "cost": 0,
    "pack": 12,
    "unit": "PKTS"
  },
  {
    "code": "AG55",
    "name": "[AG55] ADMA TEA PREMIX ORIGNAL KARAK (20 GM * 10 SACHET) x 12 PKTS أدما شاي بريمكس أصلي",
    "cost": 0,
    "pack": 12,
    "unit": "PKTS"
  },
  {
    "code": "AG61",
    "name": "[AG61] GREEN PITTED OLIVE 3150 GM x 6 CAN زيتون أخضر مغطى بالبقسماط",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AG62",
    "name": "[AG62] GREEN SLICED OLIVE 3150 GM x 6 CAN زيتون أخضر شرائح",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AG63",
    "name": "[AG63] BLACK PITTED OLIVE 3150 GM x 6 CAN زيتون أسود منزوع النواة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AG64",
    "name": "[AG64] BLACK SLICED OLIVE 3150 GM x 6 CAN شرائح زيتون اسود",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AG65",
    "name": "[AG65] ADMA JALAPENO PEPPER SLICED 3150 GM x 6 CAN فلفل هالابينو شرائح",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AG66",
    "name": "[AG66] WHOLE GREEN OLIVE 720 GM x 12 BTLS زيتون أخضر كامل 720  جم × 12  زجاجة",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AG67",
    "name": "[AG67] WHOLE BLACK OLIVE 720 GM x 12 BTLS زيتون أسود كامل 720  جم × 12  زجاجة",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AG68",
    "name": "[AG68] ADMA JALAPENO PEPPER SLICES 720 GM x 12 BTLS فلفل هالابينو شرائح",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AG98",
    "name": "[AG98] JOSHANDA (MARHABA) 50 BOX * 150 GMS جوشاندا (مرحبا) 150  جرام",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AG99",
    "name": "[AG99] SAT ISABGOL (MARHABA) 80 BOX * 100 GMS اسبغول (مرحبا) 100  جرام",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AGF01",
    "name": "[AGF01] WICK FUEL FOR HEATING 24PCS(6HRS) مواد تسخين الطعام 6  ساعة 24  حبة",
    "cost": 0,
    "pack": 24,
    "unit": "PCS"
  },
  {
    "code": "AH08",
    "name": "[AH08] OLIVE OIL EXTRA VIRGIN (MARA) 500ML  x 12 BTLS زيت الزيتون البكر الممتاز (مارا)500  ملي ليتر",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AH32",
    "name": "[AH32] COOKING OIL AL ARABIE 17 LTR * 1 TIN زيت الطبخ العربي 17  لتر * 1  علبة",
    "cost": 0,
    "pack": 1,
    "unit": "TIN"
  },
  {
    "code": "AH33",
    "name": "[AH33] COOKING OIL AL AFIA 17 LTR * 1 TIN زيت الطبخ  17  لتر * 1  علبة",
    "cost": 0,
    "pack": 1,
    "unit": "TIN"
  },
  {
    "code": "AK41",
    "name": "[AK41] VINEGAR 270 ML x 24 BTLS خل 270  مل",
    "cost": 0,
    "pack": 24,
    "unit": "BTLS"
  },
  {
    "code": "AK44",
    "name": "[AK44] TAMARIND SAUCE 315 GMS x 24 BTLS صلصة التمر الهندي 315  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "BTLS"
  },
  {
    "code": "AK45",
    "name": "[AK45] GREEN CHILLI SAUCE 315 GMS x 24 BTLS صلصة الفلفل الأخضر 315  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "BTLS"
  },
  {
    "code": "AK46",
    "name": "[AK46] CHILLI GARLIC SAUCE 315 GMS x 24 BTLS صلصة الثوم الحارة 315  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "BTLS"
  },
  {
    "code": "AK48",
    "name": "[AK48] VINEGAR 270 ML x 12 BTLS خل 270  مل",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK49",
    "name": "[AK49] SOY SAUCE 270 ML x 12 BTLS صلصة الصويا 270  مل",
    "cost": 44.76,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK50",
    "name": "[AK50] CHILLI SAUCE 270 ML x 12 BTLS صلصة الفلفل الحار 270  مل",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK52",
    "name": "[AK52] GREEN CHILLI SAUCE 315 GMS x 12 BTLS صلصة الفلفل الأخضر 315  جرام",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK53",
    "name": "[AK53] CHILLI GARLIC SAUCE 315 GMS x 12 BTLS صلصة الثوم الحارة 315  جرام",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK55",
    "name": "[AK55] SWEET CHILLI SAUCE 325 GMS x 12 BTLS صلصة الفلفل الحلو 325  جرام",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK56",
    "name": "[AK56] BAR B.Q.SAUCE 325 GMS x 12 BTLS صوص البار 325  جرام",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK58",
    "name": "[AK58] CHILLI SAUCE 290 G x 12 BTLS صلصة الفلفل الحار 290  جرام",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK59",
    "name": "[AK59] CHILLI GARLIC SAUCE 310 GMS x 12 BTLS صلصة الثوم الحارة 310  جرام",
    "cost": 54,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK60",
    "name": "[AK60] GREEN CHILLI SAUCE 310 GMS x 12 BTLS صلصة الفلفل الأخضر 310  جرام",
    "cost": 52.88,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK61",
    "name": "[AK61] TAMARIND SAUCE 310 GMS x 12 BTLS صلصة التمر الهندي 310  جرام",
    "cost": 49.09,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK62",
    "name": "[AK62] TAMARIND & DATE SAUCE 310 GMS x 12 BTLS تمر هندي مع صلصة التمر 310  جرام",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK63",
    "name": "[AK63] BAR B.Q.SAUCE 300 GMS x 12 BTLS صوص البار 300  جرام",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK64",
    "name": "[AK64] SWEET CHILLI SAUCE 300 GMS x 12 BTLS صلصة الفلفل الحلو 300  جرام",
    "cost": 36.55,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AK65",
    "name": "[AK65] TOMATO KETCHUP 300 GMS x 12 BTLS صلصة الطماطم  300  جرام",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AL21",
    "name": "[AL21] ADMA CHICK PEAS 540ML X  12  ادمة حمص 540  ملى 12  حبة",
    "cost": -55.2,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AL22",
    "name": "[AL22] BAKED BEANS 420 G x 24 CAN (MARA) فاصولية طماطم 420  جرام (مارا)",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AM17",
    "name": "[AM17] SEMOLINA MACULEK 500G 36PCS السميد ماكولاكس 500  جرام 36  حبة",
    "cost": 0,
    "pack": 36,
    "unit": "PCS"
  },
  {
    "code": "ANF001",
    "name": "[ANF001] CLEANING GEL 2KG * 6 BTLS جل بست صنوبر 2  كيلو",
    "cost": 0,
    "pack": 6,
    "unit": "BTLS"
  },
  {
    "code": "AP01CHH",
    "name": "[AP01CHH] PKLE M CHILLI HYD 340G 12BTL مخلل فلفل 340  جرام 12  حبة",
    "cost": 46.67,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP01CH",
    "name": "[AP01CH] PKLE MHR CHILLI 340G 12BTL مخلل فلفل 340  جرام 12  حبة",
    "cost": 60,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP01GNP",
    "name": "[AP01GNP] PASTE MHR GINGER 320G 12BTL معجون الزنجبيل 320  جرام 12  حبة",
    "cost": 48.43,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP01GRGNP",
    "name": "[AP01GRGNP] PASTE MHR GAR/GIN 320G 12BTL معجون الزنجبيل وثوم 320  جرام 12  حبة",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP01GRP",
    "name": "[AP01GRP] PASTE MHR GARLIC 320G 12BTL معجون الثوم 320  جرام 12  حبة",
    "cost": 59.77,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP01GR",
    "name": "[AP01GR] PKLE MHR GARLIC 340G 12BTL مخلل ثوم 340  جرام 12  حبة",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP01LM",
    "name": "[AP01LM] PKLE MHR LEMON 340G 12BTL مخلل ليمون 340  جرام 12  حبة",
    "cost": 46.44,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP01MC",
    "name": "[AP01MC] MANGO CHATNI MHRN 400G x 12BTL مانجو شاتني مهران",
    "cost": 48.47,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP01MF",
    "name": "[AP01MF] MIXED FRUIT CHATNI MHRN 400G x 12BTL شاتني مهران فواكه مشكلة",
    "cost": 48.47,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP01MGH",
    "name": "[AP01MGH] PKLE M MANGO HYD 340G 12BTLS مخلل ماجة 340  جرام 12  حبة",
    "cost": 46.82,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AP01MG",
    "name": "[AP01MG] PKLE MHR MANGO 340G 12BTL مخلل ماجة 340  جرام 12  حبة",
    "cost": 47.6,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP01MXC",
    "name": "[AP01MXC] PKLE CRUSHED MHR MIX 320G 12BTL مخلل مشكلة مطحون 320  جرام 12  حبة",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP01MXH",
    "name": "[AP01MXH] PKLE MHR MIX HYD 340G 12BTLS مخلل مشكلة 340  جرام 12  حبة",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AP01MX",
    "name": "[AP01MX] PKLE MHR MIX 340G 12BTL مخلل مشكلة 340  جرام 12  حبة",
    "cost": 45.07,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP01PC",
    "name": "[AP01PC] PLUM CHATNI MHRN 400G x 12BTL بلوم شاتني مهران",
    "cost": 48.47,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP07GNP",
    "name": "[AP07GNP] PASTE MHR GINGER 750G 12BTL معجون الزنجبيل 750  جرام 12  حبة",
    "cost": 98.03,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP07GRGNP",
    "name": "[AP07GRGNP] PASTE MHR GAR/GIN 750G 12BTL معجون الزنجبيل وثوم 750  جرام 12  حبة",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP07GRP",
    "name": "[AP07GRP] PASTE MHR GARLIC 750G 12BTL معجون الثوم 750  جرام 12  حبة",
    "cost": 117.25,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP07MG",
    "name": "[AP07MG] PKLE MHRN MANGO 1000G 12BTL مخلل ماجة 1000  جرام 12  حبة",
    "cost": 88.9,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP07MXC",
    "name": "[AP07MXC] PKLE CRUSHED MHRN MIX 750G 12BTL مخلل مشكلة مطحون 750  جرام 12  حبة",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AP07MX",
    "name": "[AP07MX] PKLE MHRN MIX 1000G 12BTL مخلل مشكلة 1000  جرام 12  حبة",
    "cost": 131.33,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "AR023",
    "name": "[AR023] RICE MHR EXTRA LONG GRAIN SELLA 1X20KG الرز  سيلا 1 * 20  كلو",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR05",
    "name": "[AR05] RICE MHR KRNL GOLD 10X2KG أرز مهران بسمتي كرنل 2*10  كيلو",
    "cost": 153.54,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR061",
    "name": "[AR061] RICE MHR KRNL GOLD 4X5KG أرز مهران بسمتي كرنل 5  كيلو",
    "cost": 145.33,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR091",
    "name": "[AR091] LONG GRAIN SELLA MHR RICE 4X5KG أرز مهران سيلا طويل الحبة  5  كيلو",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR101",
    "name": "[AR101] LONG GRAIN BASMATI MHR RICE 4X5KG أرز مهران بسمتي طويل الحبة  5  كيلو",
    "cost": 117.1,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR10",
    "name": "[AR10] RICE MHR KERNEL GOLD 20 X 1KG - PKTS أرز مهران بسمتي كرنل 1  كيلو 20  حبة",
    "cost": 164.73,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR1509",
    "name": "[AR1509] CROWN GOLDEN SELLA BASMATI RICE 40 KG أرز كراؤن  باسمتي 40  كيلو",
    "cost": 165.39,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR40",
    "name": "[AR40] ADMA PUNJABI BSMTI WHITE RICE 40 KG ارز أدمة بنجابى باسمتى أبيض",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR41",
    "name": "[AR41] ADMA BSMTI PUNJABI RICE 20 X 1 KG أرز أدمة باسمتى بنجابى",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR42",
    "name": "[AR42] ADMA BSMTI PUNJABI RICE 10 X 2 KG أرز أدمة باسمتى بنجابى",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR43",
    "name": "[AR43] ADMA RICE GOLDEN SELLA 40 KG ارز ادمة جولدن سيلة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR44",
    "name": "[AR44] ADMA RICE GOLDEN SELLA 5KG X 4BAGS ارز ادمة جولدن سيلة",
    "cost": 0,
    "pack": 4,
    "unit": "BAGS"
  },
  {
    "code": "AR49",
    "name": "[AR49] ADMA EXTRA LONG GRAIN PREMIUM BASMATI RICE 5KG X 4BAGS ادمه رز بريميم طويل جدا 5*4",
    "cost": 127.24,
    "pack": 4,
    "unit": "BAGS"
  },
  {
    "code": "AR58",
    "name": "[AR58] ADMA EXTRA LONG GRAIN PREMIUM BASMATI RICE 2KG X 10PKT ادمه رز بريميم طويل جدا 2*10",
    "cost": 133.41,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "AR59",
    "name": "[AR59] ADMA PUNJABI BSMTI WHITE RICE 40 KG (INDUS) ارز أدمة بنجابى باسمتى أبيض",
    "cost": 220.4,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR60",
    "name": "[AR60] ADMA PUNJABI BSMTI WHITE RICE 40 KG (MATCO) ارز أدمة بنجابى باسمتى أبيض",
    "cost": 222.4,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR61",
    "name": "[AR61] ADMA RICE GOLDEN SELLA 20 KG أدمه أرز ذهبي سيلا 20  كج",
    "cost": 94.88,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR62",
    "name": "[AR62] ADMA SELLA BASMATI RICE 40 KG (LMN 1509) أرز بسمتي أدما سيلا 40  كجم",
    "cost": 206.88,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR641",
    "name": "[AR641] BASHAYER RICE SELLA 40 KG-BAG أرز بشائر سيلا 40  كيلو",
    "cost": 230.63,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR68PK",
    "name": "[AR68PK] RICE CROWN GOLDEN SELLA 40KG -BAG (PAK) أرز كراؤن سيلا 40  كيلو",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR68",
    "name": "[AR68] RICE CROWN GOLDEN SELLA 40KG -BAG أرز كراؤن سيلا 40  كيلو",
    "cost": 197.75,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR69",
    "name": "[AR69] CROWN SELLA RICE 40KG-BAG أرز كراؤن سيلة 40  كيلو",
    "cost": 137.98,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR70",
    "name": "[AR70] ADMA IND RICE INDIAN ORIGIN LONG GRAIN 1121 STEAM BASMATI  RICE  100% SORTEXED CLEANED (4 X 5KG)أرز بسمتي هندي طويل الحبة، صنف 1121، مطهو بالبخار، مفروز إلكترونياً ومنظف بنسبة 100% (4 × 5  كجم).",
    "cost": 138.39,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR76",
    "name": "[AR76] CROWN PUNJABI BASMATI WHITE RICE 40 KG أرز كراؤن بنجابي ابيض باسمتي 40  كيلو",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR77",
    "name": "[AR77] ADMA EXTRA LONG GRAIN PREMIUM BASMATI RICE 1KG X 20BAGS ادمه رز بريميم طويل جدا",
    "cost": 138.29,
    "pack": 20,
    "unit": "BAGS"
  },
  {
    "code": "AR82",
    "name": "[AR82] CROWN INDIAN SELLA BASMATI RICE 40 KG (PERMIL) رز كراؤن اندين سيلا باسمتي 40  كلو(بريميل)",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR83",
    "name": "[AR83] CROWN INDIAN SELLA BASMATI RICE 10 KG * 4PKT (PERMIL) رز كراؤن اندين سيلا باسمتي 10  كلو * 4",
    "cost": 0,
    "pack": 4,
    "unit": "PKT"
  },
  {
    "code": "AR85",
    "name": "[AR85] ADMA PUNJAB BASMATI WHITE RICE 40 KG (IND) ادمة  رز بنجابي باسمتي  40  كلو",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR86",
    "name": "[AR86] RICE CROWN GOLDEN SELLA EXTRA LONG MATCO PK 40 KG كراون جولدن سيلا ماتكو طويل جدًا 40  كجم",
    "cost": 193.61,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR87",
    "name": "[AR87] INDIAN SELLA BASMATI LN 40 KG أرز سيلا بسمتي هندي 40  كيلو",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR88",
    "name": "[AR88] ADMA SELLA FINE RICE 40 KG ارز ادمة سيلة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AR89",
    "name": "[AR89] ADMA SELLA CREAMY RICE 40 KG ارز ادمة سيلة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AV01",
    "name": "[AV01] VERMICLIES MHR 200G 60PKT شعرية مهران 200  جرام 60  حبة",
    "cost": 80.58,
    "pack": 60,
    "unit": "PKT"
  },
  {
    "code": "AV05",
    "name": "[AV05] VERMICLIES MHR 200G 12x4 PKT (1+3) شعرية مهران 200  جرام",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AV06",
    "name": "[AV06] VERMICILIES MEHRAN 150G 48PKT شعرية مهران 150  جرام",
    "cost": 35.07,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "AV07",
    "name": "[AV07] PHENI MHR 150 G 24 PKT فيني مهران 150  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "AW060",
    "name": "[AW060] HAMALAYAN PINK SALT MHR 575 G 12 BTLS ملح وردي حمالية 575  جرام",
    "cost": 133.94,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AW070",
    "name": "[AW070] HAMALAYAN PINK SALT MHR 800 G 12 POUCHES ملح وردي حمالية 800  جرام",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "AW080",
    "name": "[AW080] HAMALAYAN PINK SALT MHR 200 G 12 BTLS (GRINDER) ملح وردي حمالية 200  جرام",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "AZ99",
    "name": "[AZ99] EMPTY WODDEN PALLET طبلية",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IAR504",
    "name": "[IAR504] ADMA XXL INDIAN CREAMY SELLA BASMATI RICE 20 KG أدما XXL أرز بسمتي هندي كريمي سيلا 20  كجم",
    "cost": 89.97,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IAR505",
    "name": "[IAR505] ADMA CREAMY SELLA RICE 2 * 20 KG أدما  أرز كريمي سيلا 20  كجم (1509)",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IKF514",
    "name": "[IKF514] PEELED TOMATO 6 X 2500GM (ADMA)",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IMR200",
    "name": "[IMR200] BIRYANI MASALA MHR 55 + 27.50 GM EXTRA FREE * 48 PKTS برياني ماسالا مهران 55 + 27.50  جم اضافية مجانا",
    "cost": 0,
    "pack": 48,
    "unit": "PKTS"
  },
  {
    "code": "IMR201",
    "name": "[IMR201] TIKKA MASALA MHR 50 + 25 GM EXTRA FREE * 48 PKTS تكا ماسالا مهران 50 + 25  جم اضافية مجانا",
    "cost": 124.8,
    "pack": 48,
    "unit": "PKTS"
  },
  {
    "code": "IMR202",
    "name": "[IMR202] FISH MASALA MHR 50 + 25 GM EXTRA FREE * 48 PKTS سمك مسالا مهران 50 + 25  جم اضافية مجانا",
    "cost": 124.38,
    "pack": 48,
    "unit": "PKTS"
  },
  {
    "code": "IMR203",
    "name": "[IMR203] CHICKEN MASALA MHR 50 + 25 GM EXTRA FREE * 48 PKTS دجاج ماسالا مهران 50 + 25  جم اضافية مجانا",
    "cost": 0,
    "pack": 48,
    "unit": "PKTS"
  },
  {
    "code": "IMR204",
    "name": "[IMR204] TANDOORI MASALA MHR 50 + 25 GM EXTRA FREE * 48 PKTS تندوري ماسالا مهران 50 + 25  جم اضافية مجانا",
    "cost": 133.58,
    "pack": 48,
    "unit": "PKTS"
  },
  {
    "code": "IMR205",
    "name": "[IMR205] QURMA MASALA MHR 50 + 25 GM EXTRA FREE * 48 PKTS كورما ماسالا مهران 50 + 25  جرام إضافية مجاناً",
    "cost": 123.97,
    "pack": 48,
    "unit": "PKTS"
  },
  {
    "code": "IMR206",
    "name": "[IMR206] SINDHI BIRYANI MASALA MHR 60 + 30 GM EXTRA FREE * 48 PKTS سيندي برياني ماسالا مهران 60 + 30  جم اضافية مجانا",
    "cost": 0,
    "pack": 48,
    "unit": "PKTS"
  },
  {
    "code": "IMR207",
    "name": "[IMR207] PULAO BIRYANI MASALA MHR 50 + 25 GM EXTRA FREE * 48 PKTS بولاو برياني ماسالا مهران 50 + 25  جرام إضافية مجاناً",
    "cost": 0,
    "pack": 48,
    "unit": "PKTS"
  },
  {
    "code": "IMR208",
    "name": "[IMR208] BOMBAY BIRYANI MASALA MHR 60 + 30 GM EXTRA FREE * 48 PKTS بومباي برياني ماسالا مهران 60 + 30  جرام إضافية مجاناً",
    "cost": 130.08,
    "pack": 48,
    "unit": "PKTS"
  },
  {
    "code": "IMR209",
    "name": "[IMR209] CHAAT MASALA MHR 50 + 25 GM EXTRA FREE * 48 PKTS شات مسالا مهران 50 + 25  جم اضافية مجانا",
    "cost": 124.8,
    "pack": 48,
    "unit": "PKTS"
  },
  {
    "code": "IMR210",
    "name": "[IMR210] BUKHARI RICE 100GMS + BOMBAY BIRYANI 120GMS 2x24 PKT أرز بخاري 100  جرام + برياني بومباي 120  جرام",
    "cost": 196.73,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "IMR211",
    "name": "[IMR211] SAUDI KABSA 100GMS + BIRYANI MASALA 110GMS 2x24 PKT كبسة السعودية 100  جرام + برياني ماسالا 110  جم",
    "cost": 207.24,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "IMR212",
    "name": "[IMR212] SKHALEEJI BIRYANI 100GMS + CHICKEN MUTTON CURRY 100GMS 2x24 PKT برياني خليجي 100  غرام + كاري الدجاج واللحم 100  غرام",
    "cost": 181.45,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "IMR213",
    "name": "[IMR213] MANDI SPICE 100GMS +SINDHI BIRYANI 120GMS 2x24 PKT بهارات المندي 100  جرام + بهارات السندي برياني 120  جرام",
    "cost": 196.73,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "IMR214",
    "name": "[IMR214] SHAWARMA SPICE 100GMS + ACHAR GOSHT 100GMS 2x24 PKT بهارات الشاورما 100  جرام + بهارات أچار گوشت (لحم مخلل) 100  جرام",
    "cost": 181.45,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "IMR215",
    "name": "[IMR215] SHEESH TAWOOK 100GMS + QORMA MASALA 2x24 PKT شيش طاووق 100  جرام + كورما ماسالا 100  جم",
    "cost": 181.45,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "IOC101",
    "name": "[IOC101] ORYX FEAST VANILLA CREAM (12+4) * 32 GM x 6 PKT أوريكس فيست كريمة الفانيليا",
    "cost": 38.19,
    "pack": 6,
    "unit": "PKT"
  },
  {
    "code": "IOC102",
    "name": "[IOC102] ORYX FEAST CHOCOLATE COATED (12 * 32) GM x 9 PKT أوريكس فيست شوكولاتة مغطاة",
    "cost": 51.91,
    "pack": 9,
    "unit": "PKT"
  },
  {
    "code": "IOC201",
    "name": "[IOC201] ORYX HANGOUT CHCO CHIP COOKIES  (8 * 72) GM x 6 PKT أوريكس هانغ أوت شيكو كوكيز",
    "cost": 41.79,
    "pack": 6,
    "unit": "PKT"
  },
  {
    "code": "IOC202",
    "name": "[IOC202] ORYX HANGOUT MIXED NUTS COOKIES  (8 * 72) GM x 6 PKT أوريكس هانغ أوت كوكيز بالمكسرات",
    "cost": 40.9,
    "pack": 6,
    "unit": "PKT"
  },
  {
    "code": "IOC203",
    "name": "[IOC203] ORYX HANGOUT BUTTER COOKIES  (8 * 72) GM x 6 PKT أوريكس هانجوت كوكيز بالزبدة",
    "cost": 0,
    "pack": 6,
    "unit": "PKT"
  },
  {
    "code": "IOC301",
    "name": "[IOC301] ORYX CREAM SIXER CHOCOLATE  (12 * 43) GM x 4 PKT أوريكس كريمة الشوكولاتة",
    "cost": 0,
    "pack": 4,
    "unit": "PKT"
  },
  {
    "code": "IOC302",
    "name": "[IOC302] ORYX CREAM SIXER ORANGE  (12 * 43) GM x 4 PKT أوريكس كريم برتقال",
    "cost": 0,
    "pack": 4,
    "unit": "PKT"
  },
  {
    "code": "IOC303",
    "name": "[IOC303] ORYX CREAM SIXER MANGO (12 * 43) GM x 4 PKT أوريكس كريم مانجو",
    "cost": 0,
    "pack": 4,
    "unit": "PKT"
  },
  {
    "code": "IOC401",
    "name": "[IOC401] ORYX GLUCOSE  (12 * 40) GM x 8 PKT أوريكس جلوكوز",
    "cost": 25,
    "pack": 8,
    "unit": "PKT"
  },
  {
    "code": "IOC402",
    "name": "[IOC402] ORYX MILK & MALT (12 * 40) GM x 8 PKT أوريكس حليب وشعير",
    "cost": 0,
    "pack": 8,
    "unit": "PKT"
  },
  {
    "code": "IOC403",
    "name": "[IOC403] ORYX NICE (12 * 40) GM x 8 PKT أوريكس نايس",
    "cost": 27.37,
    "pack": 8,
    "unit": "PKT"
  },
  {
    "code": "IOC404",
    "name": "[IOC404] ORYX KRACKLITE SALTED(12 * 26 GM) x 6 PKT أوريكس كراكلايت مملح",
    "cost": 0,
    "pack": 6,
    "unit": "PKT"
  },
  {
    "code": "IOC501",
    "name": "[IOC501] ORYX MAAMOUL DATE FILLED COOKIES (16 * 20) GM x 12 PKT أوريكس معمول بالتمر",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IOC502",
    "name": "[IOC502] ORYX N'JOY CHOCO CHIP COOKIES (12 * 36) GM x 6 PKT أوريكس نجوي كوكيز برقائق الشوكولاتة",
    "cost": 34.32,
    "pack": 6,
    "unit": "PKT"
  },
  {
    "code": "IOC503",
    "name": "[IOC503] ORYX CRACKER (12 * 30) GM x 4 PKT اوريكس كراكر",
    "cost": 16.04,
    "pack": 4,
    "unit": "PKT"
  },
  {
    "code": "IOC505",
    "name": "[IOC505] ORYX DIGESTIVE (3 * 153) GM x 8 PKT  أوريكس دايجستف",
    "cost": 21.62,
    "pack": 8,
    "unit": "PKT"
  },
  {
    "code": "IOC506",
    "name": "[IOC506] ORYX KRUNCHIES CHOCOLATE (12 * 32) GM x 6 PKT شوكولاتة أوريكس كرانشيز",
    "cost": 40.84,
    "pack": 6,
    "unit": "PKT"
  },
  {
    "code": "IOC507",
    "name": "[IOC507] ORYX KRUNCHIES HAZELNUT (12 * 32) GM x 6 PKT رقائق أوريكس كرانشيز بالبندق",
    "cost": 44.77,
    "pack": 6,
    "unit": "PKT"
  },
  {
    "code": "IOC508",
    "name": "[IOC508] ORYX KRUNCHIES VANILLA (12 * 32) GM x 6 PKT أوريكس كرنشيز فانيليا",
    "cost": 0,
    "pack": 6,
    "unit": "PKT"
  },
  {
    "code": "IOC509",
    "name": "[IOC509] ORYX DIGESTIVE CHOCOLATE COATED BISCUITS (6 * 28) GM x 12 PKT  بسكويت أوريكس دايجستف المغطى بالشوكولاتة",
    "cost": 37.08,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IOC510",
    "name": "[IOC510] ORYX DATE BAR 63 GM x 48 PKT  حلوى تمر أوريكس",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "IOT210",
    "name": "[IOT210] MAHMOOD CEYLON BLACK TEA 10*450 GM TIN محمود شاي أسود سيلاني 10*450  جم علبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT211",
    "name": "[IOT211] MAHMOOD CEYLON BLACK TEA  18 * (100x2GM BAGS) محمود - شاي أسود سيلاني 18* (2جم × 100  كيس)",
    "cost": 139.49,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT212",
    "name": "[IOT212] MAHMOOD CEYLON BLACK TEA 12 * (50x2GM BAGS) شاي محمود سيلاني أسود 12 * (50 × 2  جم كيس)",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT214",
    "name": "[IOT214] MAHMOOD EARL GREY TEA 18 * (100x2GM BAGS) شاي محمود إيرل جراي 18 * (100 × 2  جم أكياس)",
    "cost": 139.48,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT216",
    "name": "[IOT216] MAHMOOD CARDAMOM TEA 18 * (100x2GM BAGS) شاي محمود هيل 18*(100×2جم كيس)",
    "cost": 139.48,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT217",
    "name": "[IOT217] MAHMOOD CEYLON OPA TEA 20 * 450 GM محمود شاي سيلاني أوبا 20*450  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT218",
    "name": "[IOT218] MAHMOOD SUPER PEKOE TEA 20 * 450 GM شاي محمود سوبر بيكو 20*450  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT219",
    "name": "[IOT219] MAHMOOD CEYLON SUPER PEKOE TEA 20 * 400 GM محمود شاي سيلاني سوبر بيكو 20*400  جم",
    "cost": 216.22,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT220",
    "name": "[IOT220] MAHMOOD LEMON GREEN TEA 24 * (25x2GM BAGS) محمود - شاي أخضر بالليمون 24 * (25 × 2  جم كيس)",
    "cost": 43.26,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT221",
    "name": "[IOT221] MAHMOOD EARL GREY TEA 20 * 200 GM محمود شاي إيرل جراي 20*200  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT222",
    "name": "[IOT222] MAHMOOD CEYLON BLACK TEA 20 * 200 GM محمود شاي أسود سيلاني 20*200  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT223",
    "name": "[IOT223] MAHMOOD CARDAMOM TEA 20 * 200 GM شاي محمود هيل 20*200  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT224",
    "name": "[IOT224] MAHMOOD EARL GREY TEA 10 * 450 GM TIN محمود شاي إيرل جراي 10*450  جم علبة",
    "cost": 125.69,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT225",
    "name": "[IOT225] MAHMOOD CARDAMOM TEA 10 * 450 GM TIN شاي محمود هيل 10*450  جرام علبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT226",
    "name": "[IOT226] MAHMOOD CEYLON SUPER OPA TEA 20 * 450 GM محمود شاي سيلاني سوبر أوبا 20*450  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT227",
    "name": "[IOT227] MAHMOOD GREEN TEA 24 * (25x2GM BAGS) محمود شاي أخضر 24*(25×2جم كيس)",
    "cost": 41.55,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT228",
    "name": "[IOT228] MAHMOOD MINT GREEN TEA 24 * (25x2GM BAGS) شاي محمود اخضر بالنعناع 24*(25×2جم كيس)",
    "cost": 41.56,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT229",
    "name": "[IOT229] MAHMOOD GREEN TEA 18 * (100x2GM BAGS) محمود شاي أخضر 18*(100×2جم كيس)",
    "cost": 120.34,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT230",
    "name": "[IOT230] MAHMOOD SPECIAL BLEND BLACK TEA 48 * (25x2GM BAGS) محمود شاي أسود بالخلطة الخاصة 48 * (25 × 2  جم كيس)",
    "cost": 83.02,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT231",
    "name": "[IOT231] MAHMOOD SPECIAL BLEND BLACK TEA 18 * (100x2GM BAGS)+MUG محمود - شاي أسود بالخلطة الخاصة 18 * (100 × 2  جرام أكياس) + كوب هدية",
    "cost": 120.24,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT232",
    "name": "[IOT232] MAHMOOD COFFEE 3IN1 STICK (18GR * 24) X 24 PKT قهوة محمود 3  في 1",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IOT233",
    "name": "[IOT233] MAHMOOD COFFEE GOLD GLASS JAR 200GR  X 6 JAR قهوة محمود الذهبية",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT234",
    "name": "[IOT234] MAHMOOD CAPPUCCINO CLASSIC COCOA GRANULE BAG (25GR * 20) X 12 PKT محمود كابتشينو كلاسيك حبيبات الكاكاو",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IOT235",
    "name": "[IOT235] MAHMOOD COFFEE GOLD STICK (2GR * 48) X 12 PKT عصا قهوة محمود الذهبية",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IOT236",
    "name": "[IOT236] MAHMOOD COFFEE CLASSIC STICK (2GR * 48) X 12 PKT عصا قهوة محمود الكلاسيكية",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IOT237",
    "name": "[IOT237] MAHMOOD CAPPUCCINO CLASSIC CHOCO GRANULE WITHOUT SUGAR  (13.7G * 20) X 12 PKT محمود كابتشينو كلاسيك حبيبات الشوكولاتة بدون سكر",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IOT238",
    "name": "[IOT238] MAHMOOD COFFEE 3IN1 STICK GIFT MUG (18GR * 42) X 6 JAR كوب هدية 3  في 1  من محمود كوفي",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT239",
    "name": "[IOT239] MAHMOOD COFFEE 3IN1 WITH MILK FOAM STICK (18GR * 24) X 24 PKT قهوة محمود 3  في 1  مع رغوة الحليب",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IOT240",
    "name": "[IOT240] MAHMOOD COFFEE GOLD GLASS 100GR X 6 JAR قهوة محمود الذهبية",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT241",
    "name": "[IOT241]  MAHMOOD COFFEE ICE MOCHA 220ML 1 * 24 CAN قهوة محمود موكا مثلجة 220  مل",
    "cost": 67.66,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT242",
    "name": "[IOT242] MAHMOOD COFFEE ICE LATTE 220ML 1 * 24 CAN قهوة محمود لاتيه مثلجة 220  مل",
    "cost": 66.86,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT243",
    "name": "[IOT243] MAHMOOD INSTANT TURKISH COFFEE MILK & SUGAR STICK (12x25GM) * 12 PKT قهوة محمود سريعة التحضير بالحليب والسك",
    "cost": 69.72,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IOT244",
    "name": "[IOT244] MAHMOOD INSTANT TURKISH COFFEE MILK & NO SUGAR STICK (12x19 GM) * 12 PKT قهوة محمود سريعة التحضير بالحليب وبدون سكر",
    "cost": 71.3,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IOT245",
    "name": "[IOT245] MAHMOOD COFFEE PURE STICK (48x2 GM) * 12 PKT  قهوة محمود نقية",
    "cost": 120.88,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IOT246",
    "name": "[IOT246] MAHMOOD COFFEE 3IN1 WITH MILK FOAM STICK (17.40 GR * 24) X 24 PKT قهوة محمود 3  في 1  مع رغوة الحليب",
    "cost": 171.5,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IOT247",
    "name": "[IOT247] MAHMOOD COFFEE 3IN1 STICK (18GR * 24) X 24 PKT قهوة محمود 3  في 1",
    "cost": 157.79,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IOT248",
    "name": "[IOT248] MAHMOOD COFFEE GOLD GLASS JAR 200GR  X 6 JAR قهوة محمود الذهبية",
    "cost": 132.38,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT249",
    "name": "[IOT249] MAHMOOD COFFEE GOLD STICK (2GR * 48) X 12 PKT عصا قهوة محمود الذهبية",
    "cost": 119.76,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IOT250",
    "name": "[IOT250] MAHMOOD COFFEE CLASSIC STICK (2GR * 48) X 12 PKT عصا قهوة محمود الكلاسيكية",
    "cost": 117,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IOT251",
    "name": "[IOT251] MAHMOOD COFFEE 3IN1 STICK GIFT MUG (18GR * 42) X 6 JAR كوب هدية 3  في 1  من محمود كوفي",
    "cost": 127.96,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT252",
    "name": "[IOT252] MAHMOOD COFFEE 3IN1 WITH MILK FOAM STICK (18GR * 24) X 24 PKT قهوة محمود 3  في 1  مع رغوة الحليب",
    "cost": 165.36,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IOT253",
    "name": "[IOT253] MAHMOOD COFFEE GOLD GLASS 100GR X 6 JAR قهوة محمود الذهبية",
    "cost": 80.92,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IOT254",
    "name": "[IOT254] MAHMOOD CAPPUCCINO CLASSIC COCOA GRANULE BAG (25GR * 20) X 12 PKT محمود كابتشينو كلاسيك حبيبات الكاكاو",
    "cost": 126.96,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IOT255",
    "name": "[IOT255] MAHMOOD CAPPUCCINO CLASSIC CHOCO GRANULE WITHOUT SUGAR  (13.7G * 20) X 12 PKT محمود كابتشينو كلاسيك حبيبات الشوكولاتة بدون سكر",
    "cost": 129.46,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "ISB101",
    "name": "[ISB101] ELSAIDY VANILLA BISCUIT 500 GM * 20 PKT (36 PCS per PKT) بسكويت فانيليا",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "ISB102",
    "name": "[ISB102] ELSAIDY COCONUT BISCUIT 500 GM * 20 PKT (72 PCS per PKT) بسكويت جوز الهند",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "ISB103",
    "name": "[ISB103] ELSAIDY PETIT FOUR & SABLEE 500 GM * 20 PKT الصعيدى بيتى فور و سابلى 20*500  جم",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "ISB104",
    "name": "[ISB104] ELSAIDY KAHK MIX 500 GM * 20 PKT كحك ميكس",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "ISB105",
    "name": "[ISB105] ELSAIDY COOKI MIX 1150 GM  * 10 PKT (72 Pcs Per PKT) كوكي مكس",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "ISB201",
    "name": "[ISB201] ELSAIDY ALMOND BAR 500 GM * 30 PKT (12 PCS Per PKT) /حلوى لوزية",
    "cost": 0,
    "pack": 30,
    "unit": "PKT"
  },
  {
    "code": "ISB202",
    "name": "[ISB202] ELSAIDY PISTACHIO BAR 500 GM * 30 PKT (12 PCS Per PKT) حلوى الفسدق",
    "cost": 0,
    "pack": 30,
    "unit": "PKT"
  },
  {
    "code": "ISB203",
    "name": "[ISB203] ELSAIDY WHITE COCONUT BAR 500 GM * 30 PKT (12 PCS Per PKT) حلوى جوز الهند",
    "cost": 0,
    "pack": 30,
    "unit": "PKT"
  },
  {
    "code": "ISB204",
    "name": "[ISB204] ELSAIDY PEANUT BAR 500 GM * 30 PKT (12 PCS per PKT) حلوى السوداني",
    "cost": 0,
    "pack": 30,
    "unit": "PKT"
  },
  {
    "code": "ISB205",
    "name": "[ISB205] ELSAIDY SESAME BAR 500 GM * 30 PKT (12 PCS per PKT) حلوى السمسم",
    "cost": 0,
    "pack": 30,
    "unit": "PKT"
  },
  {
    "code": "ISB206",
    "name": "[ISB206] ELSAIDY CARAMEL COCONUT BAR 500 GM * 30 PKT (12 PCS per PKT) حلوى جوز الهند",
    "cost": 0,
    "pack": 30,
    "unit": "PKT"
  },
  {
    "code": "ISB207",
    "name": "[ISB207] MATINAL CHOCOLATE NOUGAT 250 GM *16 PKT (17 PCS Per PKT) ماتينال نوجا شوكولاتة",
    "cost": 0,
    "pack": 16,
    "unit": "PKT"
  },
  {
    "code": "ISB208",
    "name": "[ISB208] MATINAL ALMOND NOUGAT 250 GM *16 PKT (17 PCS Per PKT) ماتينال نوجا اللوز",
    "cost": 0,
    "pack": 16,
    "unit": "PKT"
  },
  {
    "code": "IUB301",
    "name": "[IUB301] UNITED KING CAKE RUSK SUGAR FREE 350 GM * 24 PKT يونايتد كينج كيك بقسماط خالي من السكر 350  جم",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB302",
    "name": "[IUB302] UNITED KING CAKE RUSK 350 GM * 24 PKT يونايتد كينج كيك بقسماط 350  جم",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB303",
    "name": "[IUB303] UNITED KING CAKE RUSK 700 GM * 12 PKT يونايتد كينج كيك بقسماط 700  جم",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IUB304",
    "name": "[IUB304] UNITED KING CAKE RUSK 150 GM * 48 PKT يونايتد كينج كيك بقسماط 150  جرام",
    "cost": 0,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "IUB401",
    "name": "[IUB401] UNITED KING CRISPINO FRENCH HEART 170 GM * 24 PKT يونايتد كينج كريسبينو قلب فرنسي 170  جم",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB402",
    "name": "[IUB402] UNITED KING CRISPINO COCONUT DROPS 170 GM * 24 PKT يونايتد كينج كريسبينو قطرات جوز الهند 170  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB403",
    "name": "[IUB403] UNITED KING ZEERA BUTTER BISCUIT 200 GM * 24 PKT يونايتد كينج زيرا بسكويت بالزبدة 200  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB404",
    "name": "[IUB404] UNITED KING JAM DELIGHT BUTTER BISCUIT 200 GM * 24 PKT بسكويت يونايتد كينج جام ديلايت بالزبدة 200  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB405",
    "name": "[IUB405] UNITED KING CHOCOLATE DELIGHT BUTTER BISCUIT 200 GM * 24 PKT يونايتد كينج بسكويت شوكولاتة ديلايت بالزبدة 200  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB406",
    "name": "[IUB406] UNITED KING ROASTED ALMOND NAN KHATAE  300 GM * 12 PKT المملكة المتحدة لوز محمص نان خاتاي 300  جم",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IUB407",
    "name": "[IUB407] UNITED KING ASSORTED COOKIES 330 GM * 12 PKT يونايتد كينج كوكيز متنوعة 330  جم * 12  باكت",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IUB408",
    "name": "[IUB408] UNITED KING NAN KHATAE  360 GM * 12 PKT يونايتد كنج نان خاتى 360  جم",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IUB409",
    "name": "[IUB409] UNITED KING MIX BUTTER BISCUIT  200 GM * 24 PKT يونايتد كينج بسكويت بالزبدة 200  جم",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB410",
    "name": "[IUB410] UNITED KING BISCOTTI 3 in 1 180 GM * 24 PKT يونايتد كينج بسكوتي ثلاثة في واحد 180  جم",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB501",
    "name": "[IUB501] UNITED KING CRISPINO SUGAR STICKS 170 GM * 24 PKT يونايتد كينج كريسبينو أصابع سكر 170  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB502",
    "name": "[IUB502] UNITED KING CRISPINO PUFF COOKIES 170 GM * 24 PKT يونايتد كينج كريسبينو بف كوكيز 170  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB503",
    "name": "[IUB503] UNITED KING BAQAR KHANI 450 GM * 9 JAR يونايتد كينج باقر خاني 450  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IUB504",
    "name": "[IUB504] UNITED KING BAQAR KHANI 350 GM * 12 PKT يونايتد كينج باقر خاني 350  جم",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IUB505",
    "name": "[IUB505] UNITED KING BAQAR KHANI 300 GM * 12 PKT يونايتد كينج باقر خاني 300  جم",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "IUB601",
    "name": "[IUB601] UNITED KING TEA RUSK SUGAR FREE 220 GM * 24 PKT يونايتد كينج بقسماط شاي خالي من السكر 220  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB602",
    "name": "[IUB602] UNITED KING TEA RUSK 220 GM * 24 PKT يونايتد كينج بقسماط شاي 220  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB603",
    "name": "[IUB603] UNITED KING GARLIC RUSK 240 GM * 24 PKT يونايتد كينج بقسماط ثوم 240  جم",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB604",
    "name": "[IUB604] UNITED KING MILK RUSK 335 GM * 24 PKT يونايتد كينج بقسماط بالحليب 335  جم",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUB607",
    "name": "[IUB607] UNITED KING CANDY RUSK 300 GM * 9 JAR بقسماط كاندي 300  جم * 9  برطمان",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IUB608",
    "name": "[IUB608] UNITED KING BURGER RUSK 300 GM * 9 JAR بقسماط برجر 300  جم * 9  برطمان",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IUD211",
    "name": "[IUD211] UNITED KING PHENI 160 GM *20 PKT فيني 160  جم",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "IUD212",
    "name": "[IUD212] UNITED KING CHATKHARA PAPDI 250 GM * 10 PKT يونايتد كينج تشاتخارا بابدي 250  جم",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "IUD213",
    "name": "[IUD213] UNITED KING SALTY PEANUT 200 GM * 20 PKT يونايتد كينج فول سوداني مملح 200  جم",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "IUD214",
    "name": "[IUD214] UNITED KING DAL MOONG 200 GM * 20 PKT يونايتد كينج دال مونج 200  جم",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "IUD215",
    "name": "[IUD215] UNITED KING SPICY NAMAKPARAY 180 GM * 20 PKT يونايتد كينج سبايسي ناماكباراي 180  جم",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "IUD216",
    "name": "[IUD216] UNITED KING CHATKHARA PAPDI 150 GM * 20 PKT يونايتد كينج تشاتخارا بابدي 150  جم",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "IUD217",
    "name": "[IUD217] UNITED KING CHIPSINO BLACK PEPPER 75 GM * 40 PKT يونايتد كينج شيبسينو فلفل أسود 75  جم",
    "cost": 0,
    "pack": 40,
    "unit": "PKT"
  },
  {
    "code": "IUD218",
    "name": "[IUD218] UNITED KING CHIPSINO MAYO GARLIC 75 GM * 24 PKT يونايتد كينج شيبسينو مايونيز بالثوم 75  جم",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "IUD219",
    "name": "[IUD219] UNITED KING CHIPSINO PEPRICA 75 GM * 40 PKT يونايتد كينج شيبسينو بيبريكا 75  جم",
    "cost": 0,
    "pack": 40,
    "unit": "PKT"
  },
  {
    "code": "IUN100",
    "name": "[IUN100] UNITED KING ALL IN ONE NIMCO 400 GM * 10 PKT الكل في واحد نيمكو 400  جرام",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "IUN101",
    "name": "[IUN101] UNITED KING BADSHAHI MIX NIMCO 400 GM * 10 PKT بادشاهي ميكس نيمكو 400  جرام",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "IUN102",
    "name": "[IUN102] UNITED KING CRUNCHY NUT MIX 400 GM *10 PKT خليط المكسرات المقرمشة 400  جرام",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "IUN103",
    "name": "[IUN103] UNITED KING DAL MOONG 400 GM *10 PKT دال مونج 400  جرام",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "IUN104",
    "name": "[IUN104] UNITED KING KHATA MITHA MIX 400 GM *10 PKT خلطة خاتا ميثا 400  جم",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "IUN105",
    "name": "[IUN105] UNITED KING NIMCO MIX 400 GM *10 PKT نيمكو ميكس 400",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "IUN200",
    "name": "[IUN200] UNITED KING ALL IN ONE NIMCO 200 GM *20 PKT الكل في واحد نيمكو 200  جم",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "IUN201",
    "name": "[IUN201] UNITED KING BADSHAHI MIX NIMCO 200 GM *20 PKT بادشاهي ميكس نيمكو 200  جم",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "IUN202",
    "name": "[IUN202] UNITED KING CHEWRA CLASSIC 200 GM *20 PKT شورا كلاسيك 200  جم",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "IUN203",
    "name": "[IUN203] UNITED KING KHATA MITHA MIX 200 GM *20 PKT خطه ميثا مكس 200  جم",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "IUN204",
    "name": "[IUN204] UNITED KING NIMCO MIX 200 GM *20 PKT نيمكو ميكس 200  جم",
    "cost": 0,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "IUN205",
    "name": "[IUN205] UNITED KING BADSHAHI MIX NIMCO 100 GM *40 PKT بادشاهي ميكس نيمكو 100  جم",
    "cost": 0,
    "pack": 40,
    "unit": "PKT"
  },
  {
    "code": "IUN206",
    "name": "[IUN206] UNITED KING CHEWRA CLASSIC 100 GM *40 PKT شورا كلاسيك 100  جم",
    "cost": 0,
    "pack": 40,
    "unit": "PKT"
  },
  {
    "code": "IUN207",
    "name": "[IUN207] UNITED KING DAL MOONG 100 GM *40 PKT دال مونج 100  جم",
    "cost": 0,
    "pack": 40,
    "unit": "PKT"
  },
  {
    "code": "IUN208",
    "name": "[IUN208] UNITED KING KHATA MITHA MIX 100 GM *40 PKT خلطة خاتا ميثا 100  جم",
    "cost": 0,
    "pack": 40,
    "unit": "PKT"
  },
  {
    "code": "IUN209",
    "name": "[IUN209] UNITED KING NIMCO MIX 100 GM *40 PKT نيمكو ميكس 100  جم",
    "cost": 0,
    "pack": 40,
    "unit": "PKT"
  },
  {
    "code": "IUN210",
    "name": "[IUN210] UNITED KING POTATO SLIMS 75 GM *40 PKT بطاطس سليمس 75  جم",
    "cost": 0,
    "pack": 40,
    "unit": "PKT"
  },
  {
    "code": "IVJ001",
    "name": "[IVJ001] AQVA SALTY LYCHEE 325 ML * 24 TIN أكوا بنكهة الليتشي المملح",
    "cost": 43.52,
    "pack": 24,
    "unit": "TIN"
  },
  {
    "code": "IVJ002",
    "name": "[IVJ002] AQVA GREEN APPLE 325 ML * 24 TIN أكوافا تفاح أخضر",
    "cost": 43.08,
    "pack": 24,
    "unit": "TIN"
  },
  {
    "code": "IVJ003",
    "name": "[IVJ003] AQVA SAKURA SPRING 325 ML * 24 TIN أكوا ساكورا سبرينغ 325  مل * 24  علبة",
    "cost": 44.19,
    "pack": 24,
    "unit": "TIN"
  },
  {
    "code": "IVJ004",
    "name": "[IVJ004] AQVA LIME & MINT 325 ML * 24 TIN أكوا ليمون ونعناع 325  مل * 24  علبة",
    "cost": 44.19,
    "pack": 24,
    "unit": "TIN"
  },
  {
    "code": "IZD801",
    "name": "[IZD801] TURKISH DELIGHT 350 G * 12 BTL حلوة فستق 350",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "IZD901",
    "name": "[IZD901] HALWA COCOA 350 G * 16 BOX حلوة كاكاو 350  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IZD902",
    "name": "[IZD902] HALWA PISTACHIO 350 G * 16 BOX حلوة فستق 350",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IZD903",
    "name": "[IZD903] EFENDI HALWA PLAIN 350 GM * 16 BOX أفندي حلوة سادة 350  جم * 16  علبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IZD904",
    "name": "[IZD904] EFENDI HALWA PLAIN 700 GM * 16 BOX أفندي حلوى ساده 700  جم * 16  علبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IZD905",
    "name": "[IZD905] EFENDI HALWA PISTACHIO 350 GM * 16 BOX أفندي حلوة سادة 350  جم * 16  علبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IZD906",
    "name": "[IZD906] EFENDI HALWA PISTACHIO 700 GM * 16 BOX فيندي فستق 700  جم * 16  علبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IZD907",
    "name": "[IZD907] EFENDI HALWA PLAIN 350 GM * 12 BOX أفندي حلوة سادة 350  جم * 12  علبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IZD908",
    "name": "[IZD908] EFENDI HALWA PLAIN 700 GM * 12 BOX أفندي حلوى ساده 700  جم * 12  علبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IZD909",
    "name": "[IZD909] EFENDI HALWA PISTACHIO 700 GM * 12 BOX فيندي فستق 700  جم * 12  علبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IZD910",
    "name": "[IZD910] EFENDI HALWA PISTACHIO 350 GM * 12 BOX حلوى أفندي بالفستق 350  جم * 12  علبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IZS801",
    "name": "[IZS801] APPLE VINEGAR 500 ML * 12 BTL خل التفاح 500  مل",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "IZS802",
    "name": "[IZS802] HAWTHORN VINEGAR 500 ML * 12 BTL خل الزعرور 500  مل",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "IZS803",
    "name": "[IZS803] ARTICHOKE VINEGAR 500 ML * 12 BTL خل أرتيشوك 500  مل",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "IZS804",
    "name": "[IZS804] LEMON SAUCE 500 ML * 12 BTL صلصة الليمون 500",
    "cost": 13.52,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "IZS805",
    "name": "[IZS805] EFENDI JAM FIG 380 G * 12 BTL افندي مربى الشكل 380  جم",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "IZS806",
    "name": "[IZS806] EFENDI JAM STRAWBERRY 380 G * 12 BTL افندي مربى فراولة 380  جم",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "IZS807",
    "name": "[IZS807] EFENDI ORANGE JAM 380 G * 12 BTL افندي مربى البرتقال 380  جم",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "IZS808",
    "name": "[IZS808] EFENDI ROSE JAM 380 G * 12 BTL افندي روز جام 380",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "IZS809",
    "name": "[IZS809] EFENDI CHERRY JAM 380 G * 12 BTL افندي مربى الكرز 380  جم",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "IZS810",
    "name": "[IZS810] EFENDI APRICOT JAM 380 G * 12 BTL افندي مربى المشمش 380",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "IZS811",
    "name": "[IZS811] EFENDI APPLE JAM 380 G * 12 BTL افندي مربى التفاح 380  جم",
    "cost": 0,
    "pack": 12,
    "unit": "BTL"
  },
  {
    "code": "IZT901",
    "name": "[IZT901] EFENDI TAHINI 500 GM * 12 BOX طحينة 500  جم * 12  علبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "IZT902",
    "name": "[IZT902] EFENDI TAHINI 1000 GM * 12 BOX طحينة 1000  جم * 12  علب",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LAK001",
    "name": "[LAK001] SAUCE CHILLI GARLIC 300 G x 12 BTLS صلصة الفلفل الحار والثوم 300  جرام × 12  ملعقة صغيرة",
    "cost": 0,
    "pack": 12,
    "unit": "BTLS"
  },
  {
    "code": "LBC702",
    "name": "[LBC702] FOSTER CLARKS - CUSTARD POWDER 24 X 450 GM - CTN فوستر كلاركس - مسحوق الكاسترد",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC705",
    "name": "[LBC705] BAKING POWDER 72 X 100 GM - CTN",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC715",
    "name": "[LBC715] ROSE WATER 24 X 270ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC722",
    "name": "[LBC722] NIDO MILK POWDER 6 X 1.8 KG - CTN",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC724",
    "name": "[LBC724] MILK POWDER NZ 1 x 25 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC733",
    "name": "[LBC733] CORN STARCH 1 x 25 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC739",
    "name": "[LBC739] NUTELLA 12 X 750 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC740",
    "name": "[LBC740] NUTELLA 15 X 200 GM - نوتيلا 15 × 200  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC741",
    "name": "[LBC741] MILK POWDER 6 X 1.8 KG TAHI",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC742",
    "name": "[LBC742] VANILLA POWDER 12 x 12 x 20 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC743",
    "name": "[LBC743] NESTLE CONDENSED MILK  48 X 370 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC746",
    "name": "[LBC746] COCONUT POWDER 1 x 7 KG مسحوق جوز الهند 1 × 7  كجم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC759",
    "name": "[LBC759] JAREESH 10 G",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC764",
    "name": "[LBC764] TEA BISCUITS 1 X 24 PCS",
    "cost": 0,
    "pack": 24,
    "unit": "PCS"
  },
  {
    "code": "LBC775",
    "name": "[LBC775] FINE FLOUR 10 X 1 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC783",
    "name": "[LBC783] YEAST KHAMIRA 20 X 500 GM خميرة الخميرة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC814",
    "name": "[LBC814] NIDO MILK POWDER 6 X 2.5 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LBC816",
    "name": "[LBC816] ANCHOR MILK PAUCH 6 X 2.25 KG - حليب انكور",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB700",
    "name": "[LCB700] PEPSI  24 X 330ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB701",
    "name": "[LCB701] SEVEN UP 24 X 330ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB702",
    "name": "[LCB702] PEPSI  DIET 24 X 330ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB703",
    "name": "[LCB703] SEVEN UP DIET 24 X 330ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB704",
    "name": "[LCB704] MIRINDA CITRUS 24 X 330 MLميرندا حمضيات 24 × 330  مل",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB705",
    "name": "[LCB705] MIRINDA ORANGE 24 X 330 MLميرندا برتقال 24 × 330  مل",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB707",
    "name": "[LCB707] COCA COLA BOTTLE 24 X  330 ML - زجاجة كوكا كولا",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB718",
    "name": "[LCB718] RED BULL 24 X 250 MLرد بول 24 × 250  مل",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB728",
    "name": "[LCB728] APPLE JUICE 8 x 1 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB730",
    "name": "[LCB730] APPLE JUICE 18 x 250ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB732",
    "name": "[LCB732] PINEAPPLE JUICE 8 x 1 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB737",
    "name": "[LCB737] ORANGE JUICE 18 x 185 ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB738",
    "name": "[LCB738] APPLE JUICE 18 x 185 ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB742",
    "name": "[LCB742] KADI WATER 24 x 300 ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB750",
    "name": "[LCB750] TANG ORANGE 6 X 2 KGتانج برتقال 6 × 2  كج",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB751",
    "name": "[LCB751] TANG MANGO 6 X 2 KGتانج مانجو 6 × 2  كجم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB765",
    "name": "[LCB765] COCA COLA LIGHT BOTTLE 24 X  250 ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB767",
    "name": "[LCB767] COCA COLA LIGHT BOTTLE 24 X  320 ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCB785",
    "name": "[LCB785] COCA COLA BOTTLE 24 X  250 ML - زجاجة كوكا كولا",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCD671",
    "name": "[LCD671] LONG LIFE MILK 12 X 1 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCD672",
    "name": "[LCD672] BONI MILK PORTION 50 X 10X 15 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCD673",
    "name": "[LCD673] AL MARAI LONG LIFE MILK 1 LTR X 12 PKT",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "LCD674",
    "name": "[LCD674] SAUDIA MILK 1 LTR X 12 PKT",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "LCD677",
    "name": "[LCD677] CONDENSED MILK 48 X 397 GMحليب مكثف 48 × 397  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCD697",
    "name": "[LCD697] PROCESSED TRIANGLE CHEESE 36 X 120 GM جبنة مثلثات مطبوخة 36 × 120  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCN615",
    "name": "[LCN615] HAZELNUTS KERNELS 1 X 10 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCN625",
    "name": "[LCN625] RAISIN  10 KG - CTN",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO200",
    "name": "[LCO200] AL ARABI VEGITABLE OIL 17 LTR - TIN - زيت نباتي العربي",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO201",
    "name": "[LCO201] HALA FRYING OIL 17 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO202",
    "name": "[LCO202] AFIA OIL 17 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO206",
    "name": "[LCO206] AFIA OIL 6 x 1.5 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO217",
    "name": "[LCO217] POMACE OLIVE OIL 10 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO221",
    "name": "[LCO221] MUSTARD OIL 20 X 500 ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO224",
    "name": "[LCO224] OLIVE GREEN BIG 12X200GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO231",
    "name": "[LCO231] ELITA SUNFLOWER OIL 17 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO232",
    "name": "[LCO232] SOYBEAN OIL SUNNY 1 X 18 LTRزيت فول الصويا صني 1 × 18  لتر",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO235",
    "name": "[LCO235] SUNFLOWER OIL ZAHRATI 6 x 1.5 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO240",
    "name": "[LCO240] AREEJ OIL 1.5 LTRS * 6 BTLS زيت أريج 1.5  لتر",
    "cost": 0,
    "pack": 6,
    "unit": "BTLS"
  },
  {
    "code": "LCO241",
    "name": "[LCO241] CORN OIL 2 X 9 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO242",
    "name": "[LCO242] SUN FLOWER OIL 18 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO243",
    "name": "[LCO243] SUNFLOW OIL 5 LTRS * 4 BTLS زيت دوار الشمس",
    "cost": 0,
    "pack": 4,
    "unit": "BTLS"
  },
  {
    "code": "LCO244",
    "name": "[LCO244] AREEJ SUNFLOWER OIL 5 LTRS * 4 BTLS زيت دوار الشمس أريج",
    "cost": 0,
    "pack": 4,
    "unit": "BTLS"
  },
  {
    "code": "LCO245",
    "name": "[LCO245] AL WAHA COOKING OIL 1.5 LTRS * 6 BTLS زيت الطهي الواحة",
    "cost": 0,
    "pack": 6,
    "unit": "BTLS"
  },
  {
    "code": "LCO246",
    "name": "[LCO246] RAED FINE COOKING OIL 1.5 LTRS * 6 BTLS زيت طهي فاخر من ريد",
    "cost": 0,
    "pack": 6,
    "unit": "BTLS"
  },
  {
    "code": "LCO247",
    "name": "[LCO247] AL HABIB OIL TANAK 17 LTR الحبيب تنك 17  لتر",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO248",
    "name": "[LCO248] DALAL OIL 6 x 1.5 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO249",
    "name": "[LCO249] SUN PURE OIL COOKING OIL 4 x 5 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO250",
    "name": "[LCO250] SUN LIFE OIL 4 x 5 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO251",
    "name": "[LCO251] FAKHAMA OIL 4 x 5 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO252",
    "name": "[LCO252] PURE SUNFLOWER OIL 6 X 1.5 LTR زيت دوار الشمس النقي 6 × 1.5  لتر",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO253",
    "name": "[LCO253] COOKING OIL AL RAID 17 LTR * 1 TIN زيت الرائد 17  لتر",
    "cost": 0,
    "pack": 1,
    "unit": "TIN"
  },
  {
    "code": "LCO253",
    "name": "[LCO253] FATIN OIL SHAFAF 1.5 LTRS * 6 BTLS زيت دهن شاف",
    "cost": 0,
    "pack": 6,
    "unit": "BTLS"
  },
  {
    "code": "LCO261",
    "name": "[LCO261] GREEN OLIVE SLICE 6 x 500 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO301",
    "name": "[LCO301] Zubaida Oil Thanak 17 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO302",
    "name": "[LCO302] SPOONZ COOKING OIL 5 LTRS * 4 BTLS زيت الطبخ سبونز 5  لتر * 4",
    "cost": 0,
    "pack": 4,
    "unit": "BTLS"
  },
  {
    "code": "LCO303",
    "name": "[LCO303] SUNNY COOKING OIL 6 x 1.5 LTR زيت الطبخ صني 6 × 1.5  لتر",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LCO304",
    "name": "[LCO304] HAYAT SHAFAF OIL 1.5 LTRS * 6 BTLS زيت حياة شصاف 1.5  لتر * 6  لتر",
    "cost": 0,
    "pack": 6,
    "unit": "BTLS"
  },
  {
    "code": "LCO305",
    "name": "[LCO305] COOKING OIL AL ARABIE - 4 * 2.9 LTR  زيت العربي 4*  2.9  لتر",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LDI550",
    "name": "[LDI550] WHOLE OATS  HANAA 12 X 1 KGشوفان كامل حنا 12 × 1  كجم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LDI551",
    "name": "[LDI551] OATS 24 X 500 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LDI561",
    "name": "[LDI561] WHOLE OATS HANA 12 x 900 GM (copy)",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LDS318",
    "name": "[LDS318] TOMATO KETCHUP 4 X 5 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LDS323",
    "name": "[LDS323] WHITE VINEGAR GOODY 4 x 3.70 LTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LDS330",
    "name": "[LDS330] HOT SUACE 36 X 88 ML",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LDS336",
    "name": "[LDS336] HOT SAUCE 12 x 474 ML - CTN",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LDS340",
    "name": "[LDS340] WHITE VINEGAR 4 x 3.78 lTR",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LDS360",
    "name": "[LDS360] MAYONNAISE 4 X 3.78 GOODY",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LES101",
    "name": "[LES101] AL ESRAA SUGAR 1KG * 20 PKTالاسراء سكر",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LES102",
    "name": "[LES102] AL ESRAA SUGAR 2 KG X 10 PKT سكر الأسرة",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LFD035",
    "name": "[LFD035] KIRI JUBIN 8 x 400 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LFM201",
    "name": "[LFM201] CEYLON BLACK TEA 1st TEA * 36 PK * 100 TEA BAGS شاي أسود سيلاني أول شاي",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LFM203",
    "name": "[LFM203] CEYLON GREEN TEA 1st TEA * 48 PK * 25 TEA BAGS شاي أخضر سيلاني",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LFM204",
    "name": "[LFM204] CEYLON ENGLISH BREAKFAST TEA 1st TEA * 24 PK * 250 GM شاي الفطور الإنجليزي",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LFM205",
    "name": "[LFM205] CEYLON ENGLISH BREAKFAST TEA 1st TEA * 48 PK * 25 TEA BAGS شاي الفطور الإنجليزي السيلاني",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LFO101",
    "name": "[LFO101] AL FAKHAMA SUN FLOWER OIL 1.5 L X 6 BTL زيت دوار الشمس الفخامة",
    "cost": 0,
    "pack": 6,
    "unit": "BTL"
  },
  {
    "code": "LJH607",
    "name": "[LJH607] JAM APRICOT 12 X 400 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LJH609",
    "name": "[LJH609] JAM HALWANI MIXED FRUIT 12 X 400 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LJH612",
    "name": "[LJH612] HONEY  12 X500 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LJH614",
    "name": "[LJH614] HONEY 96 x 25 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LJH615",
    "name": "[LJH615] HONEY 4x3KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LJH620",
    "name": "[LJH620] JAM HALWANI 12 X 400 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LJH621",
    "name": "[LJH621] JAM STARWBERRY 12 X 400 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LJH636",
    "name": "[LJH636] JAM APPLE 12 X 400 GM - ﻣﺮﺑﻰ اﻟﺘﻔﺎح",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LJH641",
    "name": "[LJH641] HALWANI FIG JAM 12 X 400 GM - حلواني مربى التين",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LKF402",
    "name": "[LKF402] FOUL MEDAMAS 24 X 450 GMS (C/F)",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LKF406",
    "name": "[LKF406] TAHINA 10KG TIN",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LKF408",
    "name": "[LKF408] CHICK PEAS 12 X 540 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LKF441",
    "name": "[LKF441] PURE GHEE 6 X 1600 GMسمن نقي 6 × 1600  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LKF443",
    "name": "[LKF443] PURE GHEE 12 X 800GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LKF452",
    "name": "[LKF452] BAKED BEANS IN TOMATO SAUCE 24 X 400 GM - فاصوليا مطبوخة في صلصة الطماطم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LKF454",
    "name": "[LKF454] BAKED BEANS IN TOMATO SAUCE 24 X 380 GM - فاصوليا مطبوخة في صلصة الطماطم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LMF001",
    "name": "[LMF001]  ALOO SAMOSA 240 GMS سمبوسة البطاطس 240  جرام",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LMF002",
    "name": "[LMF002]  VEGETABLE SAMOSA 240  سمبوسة الخضار 240",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LMF003",
    "name": "[LMF003]  VEGETABLE PARATHA 360 * 24 PKT باراثا الخضار 360",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "LMF004",
    "name": "[LMF004]  ALOO PARATHA 360 GMS  * 24 PKT باراثا البطاطس 360  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "LMF005",
    "name": "[LMF005]  WHOLE WHEAT PARATHA 400 GMS * 24 PKT باراثا القمح الكامل 400  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "LMF006",
    "name": "[LMF006]  MALABAR PARATHA 400 GMS * 24 PKT مالابار باراثا 400  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "LMF007",
    "name": "[LMF007]  PLAIN PARATHA 400 GMS * 24 PKT باراثا سادة 400  جرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKT"
  },
  {
    "code": "LMO001",
    "name": "[LMO001] MAGGI CHICKEN STOCK 1 * 18 Pkts (30*18gm) مرقة دجاج ماجي",
    "cost": 0,
    "pack": 18,
    "unit": "PKTS"
  },
  {
    "code": "LMR315",
    "name": "[LMR315] BOMBAY BIRYANI MHR MASALA 30 GM * 4 BOX * 30 SACHET بومباي برياني مسلا 30  جم 30  حبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LMR316",
    "name": "[LMR316] SINDHI BIRYANI MHR MASALA 30 GM * 4 BOX * 30 SACHET سندي برياني مسلا 30  جم 30  حبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LMR317",
    "name": "[LMR317] CHICKEN MASALA MHR 25 GM * 4 BOX * 36 SACHET ماسالا دجاج 25  جم 30  حبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LMR318",
    "name": "[LMR318] QURMA MASALA MHR 25 GM * 4 BOX * 36 SACHET قرمة ماسالا 25  جم 30  حبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LMR319",
    "name": "[LMR319] BIRYANI MASALA 30 GM * 4 BOX * 30 SACHET برياني ماسالا 30  جم 30  حبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LMR320",
    "name": "[LMR320] MEHRAN SEVEN SPICE ARABIC 100 GM * 48 PKT مهران سبعة بهارات عربية",
    "cost": 0.01,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "LMR321",
    "name": "[LMR321] MEHRAN FISH MASALA ARABIC 100 GM * 48 PKT مهران سمك ماسالا عربي",
    "cost": 188.79,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "LMR322",
    "name": "[LMR322] MEHRAN KABSA MASALA ARABIC 100 GM * 48 PKT مهران كبسة ماسالا عربية",
    "cost": 193.81,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "LMR323",
    "name": "[LMR323] MEHRAN BUKHARI RICE ARABIC 100 GM * 48 PKT مهران أرز بخاري عربي",
    "cost": 193.69,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "LMR324",
    "name": "[LMR324] MEHRAN KHALEEJI BIRYANI ARABIC 100 GM * 48 PKT مهران برياني خليجي عربي",
    "cost": 201.65,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "LMR325",
    "name": "[LMR325] MEHRAN SHAWARMA SPICE ARABIC 100 GM * 48 PKT مهران بهارات الشاورما العربية",
    "cost": 188.78,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "LMR326",
    "name": "[LMR326] MEHRAN SHEESH TAWOOK ARABIC 100 GM * 48 PKT مهران شيش طاووق عربي",
    "cost": 188.78,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "LMR353",
    "name": "[LMR353] BIRYANI MSLA MHR 1 KG * 10 PKT برياني مسلا 1  كيلو",
    "cost": 411.83,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LMR354",
    "name": "[LMR354] CURRY P. MHR 1 KG  * 10 PKT مسحوق الكاري 1  كيلو * 10  باكت",
    "cost": 183.62,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LMR355",
    "name": "[LMR355] CHICKEN MASALA MHR 1 KG  * 10 PKT مسحوق الفلفل الحار 1  كيلو",
    "cost": 379.7,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LMR356",
    "name": "[LMR356] CHAAT MASALA MHR 1 KG  * 10 PKT مسحوق الفلفل الحار 1  كيلو",
    "cost": 269.68,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LMS391",
    "name": "[LMS391] CHILLI P. MHR 1 KG  * 10 PKT مسحوق الفلفل الحار 1  كيلو",
    "cost": 220.84,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LMS392",
    "name": "[LMS392] TURMERIC P. MHR 1 KG  * 10 PKT كركم ص.م.هر 1  كيلو * 10  باكت",
    "cost": 138.6,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LMS393",
    "name": "[LMS393] BLACK PEPPER. MHR 1 KG  * 10 PKT مسحوق الفلفل الحار 1  كيلو",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LMS394",
    "name": "[LMS394] CORIANDER MHR 1 KG  * 10 PKT مسحوق الفلفل الحار 1  كيلو",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LMS395",
    "name": "[LMS395] CUMMIN POWDER MHR 1 KG  * 10 PKT مسحوق كمون مهران 1  كيلو",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LMS396",
    "name": "[LMS396] MEHRAN MANDI SPICES ARABIC 100 GM * 48 PKT مهران بهارات المندي العربية",
    "cost": 207.15,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "LMS397",
    "name": "[LMS397] MEHRAN OUZI SPICE ARABIC 100 GM * 48 PKT مهران توابل الأوزي العربية",
    "cost": 191.71,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "LMS398",
    "name": "[LMS398] MEHRAN BLACK LEMON POWDER ARABIC 100 GM * 48 PKT مهران مسحوق الليمون الأسود عربي",
    "cost": 145.06,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "LMS399",
    "name": "[LMS399] MEHRAN SUMAC POWDER ARABIC 100 GM * 48 PKT مهران مسحوق السماق العربي",
    "cost": 145.06,
    "pack": 48,
    "unit": "PKT"
  },
  {
    "code": "LMS830",
    "name": "[LMS830] VERMICLIES MHR 200 G 60 PKT - CTN",
    "cost": 0,
    "pack": 60,
    "unit": "PKT"
  },
  {
    "code": "LMS862",
    "name": "[LMS862] RED CHILLI 1 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LMS875",
    "name": "[LMS875] GINGER POWDER 12 x 190 GM - مسحوق الزنجبيل",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LND100",
    "name": "[LND100] LONG LIFE MILK NADEC 1 LTR X 12",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LNP650",
    "name": "[LNP650] PASTA MACARONI GOODY #11 24 X 450 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LNP651",
    "name": "[LNP651] PASTA FETTUCCINE 20 X 500 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LNP653",
    "name": "[LNP653] PASTA LASAGNA GOODY 12 X 500 G",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LNP654",
    "name": "[LNP654] PASTA GOODY #61  24 x 450 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LNP656",
    "name": "[LNP656] PASTA MACARONI GOODY #33 24 X 450 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LNP657",
    "name": "[LNP657] PASTA SPAGHETTI GOODY #20    24 X 450 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LNP658",
    "name": "[LNP658] PASTA VERMICELLI GOODY#60 24 x 250 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LNP665",
    "name": "[LNP665] PASTA MACARONI #10 24 X 450 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LNP667",
    "name": "[LNP667] PASTA GOODY #21  24 x 450 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LNP670",
    "name": "[LNP670] PASTA MACARONI #19 24 X 450 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LNP671",
    "name": "[LNP671] PASTA ORZO 24 x 500 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LNP672",
    "name": "[LNP672] INDOMIE NOODLES * 10 PKT (6×75) GM",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LNP683",
    "name": "[LNP683] PASTA SPAGHETTI PERFETO 24 x  450 GM - مكرونة سباغيتي بيرفيتو",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LOO201",
    "name": "[LOO201] BABA ORANGE COLOR 100 GM * 80 BTLS بابا لون برتقالي 100  جم * 80  لتر",
    "cost": 0,
    "pack": 80,
    "unit": "BTLS"
  },
  {
    "code": "LOR201",
    "name": "[LOR201] SARSON SAAG 425 GM x 12 CAN سارسون صاج 425  جم × 12  علبة",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LOR202",
    "name": "[LOR202] SARSON SAAG 800 GM x 6 CAN سارسون صاج 800  جم × 6  علب",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LOS101",
    "name": "[LOS101] AL OSRA SUGAR 1 KG X 20 PKT سكر الأسرة",
    "cost": 52.64,
    "pack": 20,
    "unit": "PKT"
  },
  {
    "code": "LOS102",
    "name": "[LOS102] AL OSRA SUGAR 2 KG X 10 PKT سكر الأسرة",
    "cost": 53.53,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LOS103",
    "name": "[LOS103] SUGAR SAUDI Al-BAYTH 50 KG BAG سكر سعودي البيث 50  كيلو كيس",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LPO801",
    "name": "[LPO801] MUSTARD OIL PRAN 500 ML x 20 BTLS زيت الخردل 500  مل × 20  زجاجة",
    "cost": 0,
    "pack": 20,
    "unit": "BTLS"
  },
  {
    "code": "LPS901",
    "name": "[LPS901] LENTIL RED ( FLAT ) 15 KG - BAG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LPS902",
    "name": "[LPS902] MUNG DAL YELLOW 15 KG BAG/SPLIT",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LPS907",
    "name": "[LPS907] DAL CHANNA 15 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LPS910",
    "name": "[LPS910] SEMOLINA COARSE 15 KG - BAG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LPS911",
    "name": "[LPS911] BESON 15 KG 777 - BAG بيسون 15  كجم 777",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LPS920",
    "name": "[LPS920] FENNEL SEED 1 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LPS930",
    "name": "[LPS930] SUGAR FINE 50 KG BAGسكر سععودي 50  كيلو غرام",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LPS932",
    "name": "[LPS932] SUGAR FINE 5 KG X 4 (20KG) AL-OSRA",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LPS934",
    "name": "[LPS934] SUGAR STEVIANA 12 X 200 GMسكر ستيفيانا 12 × 200  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LPS935",
    "name": "[LPS935] TROPICANA SLIM SUGAR 12 X 100 X 2 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LPS936",
    "name": "[LPS936] INTERNATIONAL FINE SUGAR 10Kg * 1 BAG",
    "cost": 23.05,
    "pack": 1,
    "unit": "BAG"
  },
  {
    "code": "LPS949",
    "name": "[LPS949] BROWN SUGAR 20 x 1 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LRC100",
    "name": "[LRC100] RICE SUNWHITE 6 X 5KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LRC101",
    "name": "[LRC101] RICE TWO GIRLS 40 KG - BAG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LRC109",
    "name": "[LRC109] RICE ABU KASS BASMATI 40 KG BAG أرز أبو كاس بسمتي 40  كيلو كيس",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LRC111",
    "name": "[LRC111] WALIMA RICE 40KG- BAG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LRC127",
    "name": "[LRC127] RICE TWO GIRLS 1 x 10 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LTC750",
    "name": "[LTC750] LIPTON TEABAG 1 X 36 X 100 X 2 GMS/CTN (copy)",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LTC751",
    "name": "[LTC751] LIPTON GREEN TEA 12 X 100 SACHET",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LTC754",
    "name": "[LTC754] NESCAFE 12 X 200 GM (copy)",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LTC759",
    "name": "[LTC759] NESCAFE CLASSIC 12 x 190 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LTC762",
    "name": "[LTC762] TWINING BREAKFAST TEA 10 X 50 PCS شاي الإفطار توينينج",
    "cost": 0,
    "pack": 500,
    "unit": "PCS"
  },
  {
    "code": "LTC763",
    "name": "[LTC763] TWINING GREEN TEA 6 X 50 PCS شاي توينينج الأخضر",
    "cost": 0,
    "pack": 300,
    "unit": "PCS"
  },
  {
    "code": "LTC770",
    "name": "[LTC770] QASEEM COFFEE 24 X 250 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LTC781",
    "name": "[LTC781] NESCAFE RED MUG 6 x 190 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LTC785",
    "name": "[LTC785] RABEA TEA BAG 24 X 100 EXPRESS",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LUD501",
    "name": "[LUD501] TOOTH PICK 1 X 360 PCS - خلة الأسنان 1 × 360  قطعة",
    "cost": 0,
    "pack": 360,
    "unit": "PCS"
  },
  {
    "code": "LVJ101",
    "name": "[LVJ101] VIDA SALTY LYCHEE SPARKLING FLAVOURED DRINK 325 ML * 24 TIN فيدا مشروب ليتشي مالح فوار",
    "cost": 0,
    "pack": 24,
    "unit": "TIN"
  },
  {
    "code": "LVJ102",
    "name": "[LVJ102] YOBICK YOGHURT FLAVORED ORIGNAL  310ML * 24 BTLS زبادي بنكهة أصلية",
    "cost": 0,
    "pack": 24,
    "unit": "BTLS"
  },
  {
    "code": "LVJ103",
    "name": "[LVJ103] YOBICK YOGHURT FLAVORED SAKURA  310ML * 24 BTLS زبادي بنكهة ساكورا",
    "cost": 0,
    "pack": 24,
    "unit": "BTLS"
  },
  {
    "code": "LVJ104",
    "name": "[LVJ104] YOBICK YOGHURT FLAVORED MULLBERRY BLUEBERRY  310ML * 24 BTLS زبادي بنكهة التوت الأزرق",
    "cost": 0,
    "pack": 24,
    "unit": "BTLS"
  },
  {
    "code": "LVJ105",
    "name": "[LVJ105] YOBICK YOGHURT FLAVORED FUJI APPLE  310ML * 24 BTLS تفاح فوجي بنكهة الزبادي",
    "cost": 0,
    "pack": 24,
    "unit": "BTLS"
  },
  {
    "code": "LVJ106",
    "name": "[LVJ106] YOBICK YOGHURT FLAVORED FUKUOKA STRAWBERRY  310ML * 24 BTLS فوكوكا بنكهة الزبادي والفراولة",
    "cost": 0,
    "pack": 24,
    "unit": "BTLS"
  },
  {
    "code": "LWF201",
    "name": "[LWF201] WAFRAH CORN FLAKES 10 * 250 GM وفراہ کارن فلیکس",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWF202",
    "name": "[LWF202] WAFRAH CHOCO BALLS BOY 10 * 250 GM شوكو بال",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWF203",
    "name": "[LWF203] WAFRAH CHOCO BALLS GIRL 10 * 250 GM شوكو بال",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWF204",
    "name": "[LWF204] WAFRA EARLY BREAK FASTCHOCO  CRISPIES 250 GM 10 PKT فاست شوكو كريسبي 250  جم",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LWF205",
    "name": "[LWF205] WAFRA EARLY BREAK FASTCHOCO BALL 250 GM 10 PKT بريك فاست شوكو كرات 250  جم",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LWF206",
    "name": "[LWF206] WAFRA EARLY BREAK FAST RICE  CRISPIES 250 GM 10 PKT مبكرة أرز مقرمش 250  جرام",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LWF207",
    "name": "[LWF207] WAFRA EARLY BREAKFAST BRAN FLAKES 250 GM 10 PKT رقائق النخالة للإفطار المبكر 250  جرام",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LWF208",
    "name": "[LWF208] WAFRA EARLY BREAKFAST CORNFLAKES 250 GM 10 PKT رقائق الذرة للإفطار المبكر 250  جرام",
    "cost": 0,
    "pack": 10,
    "unit": "PKT"
  },
  {
    "code": "LWF209",
    "name": "[LWF209] WAFRAH CHOCO CRISPIES BOY 10 * 250 GM شوكو كريسبي",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWF210",
    "name": "[LWF210] WAFRAH CHOCO CRISPIES GIRL 10 * 250 GM شوكو كريسبي",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWP201",
    "name": "[LWP201] WAFRAH SPAGHETTI 20 * 400 GM وافرة سباجيتي",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWP202",
    "name": "[LWP202] WAFRAH MACRONI #11 - 20 * 400 GM وفراہ میکرونی #11",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWP204",
    "name": "[LWP204] WAFRAH MACRONI #10 - 20 * 400 GM وفراہ میکرونی #10",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWP205",
    "name": "[LWP205] WAFRAH MACRONI #14 - 20 * 400 GM وفراہ میکرونی #14",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWP206",
    "name": "[LWP206] WAFRAH MACRONI #27 - 20 * 400 GM وفراہ میکرونی #27",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWP208",
    "name": "[LWP208] WAFRAH MACRONI #31 - 20 * 400 GM وفراہ میکرونی #31",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWP209",
    "name": "[LWP209] WAFRAH MACRONI #16 - 20 * 400 GM وفراہ میکرونی #16",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWP210",
    "name": "[LWP210] WAFRAH MACRONI #18 - 20 * 400 GM وفراہ میکرونی #18",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWS038",
    "name": "[LWS038] PEPRIKA POWDER 12 x 220 GM - مسحوق البابريكا",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LWS040",
    "name": "[LWS040] SAMBAR POWDER 48 X 170 GM - مسحوق سامبار",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LXX904",
    "name": "[LXX904] PAPADAM 40 X 100 G PKT",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LXX905",
    "name": "[LXX905] PAPADAM 40 X 100G VJ",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LXX913",
    "name": "[LXX913] NESTLE CERELAC 400 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LXX918",
    "name": "[LXX918] GROUND SUMAK 1 KG - PKT",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LXX919",
    "name": "[LXX919] GREEN CARAMEL 12 X 12 X 49 GMكراميل أخضر 12 × 12 × 49  جم",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LXX921",
    "name": "[LXX921] TAMAR HINDI PASTE 100 x 150 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LXX924",
    "name": "[LXX924] TABLE SALT (SASA) 24 X 750GM - CTN",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LXX926",
    "name": "[LXX926] CARDAMOM GREEN 1 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LXX928",
    "name": "[LXX928] CARDAMOM BLACK 1 KG",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LXX941",
    "name": "[LXX941] AJINOMOTO 20 X 400 GM CTN",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LXX995",
    "name": "[LXX995] COUNTRY CORN FLAKES 5 x 1000 GM",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN100",
    "name": "[LZN100] ZIA MIX NIMCO 26 G * 144 PKTS زيا ميكس نيمكو 26  جم",
    "cost": 0,
    "pack": 144,
    "unit": "PKTS"
  },
  {
    "code": "LZN102",
    "name": "[LZN102] ZIA MIX NIMCO 100 G * 24 PKTS زيا ميكس نيمكو 100  جم",
    "cost": 0,
    "pack": 24,
    "unit": "PKTS"
  },
  {
    "code": "LZN103",
    "name": "[LZN103] ZIA COATED PEANUTS CHEESE 50 G * 24 PKTS زيا الفول السوداني المغطى بالجبن 50  غرام",
    "cost": 0,
    "pack": 24,
    "unit": "PKTS"
  },
  {
    "code": "LZN104",
    "name": "[LZN104] ZIA COATED PEANUTS SALT & PEPPER 50 G * 24 PKTS فول سوداني مغلف بالملح والفلفل 50  غرام",
    "cost": 31.3,
    "pack": 24,
    "unit": "PKTS"
  },
  {
    "code": "LZN105",
    "name": "[LZN105] ZIA MIX NIMKO 40 GM*  150 PKTS زيا ميكس نيمكو",
    "cost": 87,
    "pack": 150,
    "unit": "PKTS"
  },
  {
    "code": "LZN106",
    "name": "[LZN106] ZIA DAAL MOOTH 40 GM*150 PKTS زيا دال موث",
    "cost": 86.94,
    "pack": 150,
    "unit": "PKTS"
  },
  {
    "code": "LZN107",
    "name": "[LZN107] ZIA DAAL MOONG 30 GM  150 *  PKTS زيا دال مونغ",
    "cost": 86.77,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN108",
    "name": "[LZN108] ZIA MIX NIMKO 200 GM* 24 PKTS زيا ميكس نيمكو",
    "cost": 0,
    "pack": 24,
    "unit": "PKTS"
  },
  {
    "code": "LZN109",
    "name": "[LZN109] ZIA DAAL MOOTH 200 GM  24 *  PKTS زيا دال موث",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN110",
    "name": "[LZN110] ZIA DAAL MOONG 150 GM  24 *  PKTS زيا دال مونغ",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN111",
    "name": "[LZN111] ZIA COATED PEANUTS CHEESE 25 G * 150 PKTS زيا الفول السوداني المغطى بالجبن 25  غرام",
    "cost": 86.84,
    "pack": 150,
    "unit": "PKTS"
  },
  {
    "code": "LZN112",
    "name": "[LZN112] ZIA COATED PEANUTS SALT & PEPPER 25 G * 150 PKTS فول سوداني مغلف بالملح والفلفل 25  غرام",
    "cost": 0,
    "pack": 150,
    "unit": "PKTS"
  },
  {
    "code": "LZN113",
    "name": "[LZN113] ZIA SALTED PEANUTS 20 GM  150 *  PKTS فول سوداني مملح",
    "cost": 86.9,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN114",
    "name": "[LZN114] ZIA COATED PEANUT CHEESE FAMILY PACK 125 GRAMS * 12 PKT عبوة عائلية من جبنة الفول السوداني المغلفة",
    "cost": 0,
    "pack": 12,
    "unit": "PKT"
  },
  {
    "code": "LZN115",
    "name": "[LZN115] ZIA COATED PEANUT SALT N PEPPER FAMILY PACK 125 GRAMS * 12 PKTعبوة عائلية من الفول السوداني المغطى بالملح والفلفل",
    "cost": 35.65,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN116",
    "name": "[LZN116] ZIA COATED PEANUT CREAM N HERB FAMILY PACK 125 GRAMS * 12 PKTعبوة عائلية من كريمة الفول السوداني المغطاة بالأعشاب",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN117",
    "name": "[LZN117] ZIA TOSTER GREEN CHILLI JUMBO CARTON 35 GRAMS * 12 PKTعلبة توستر جامبو من الفلفل الأخضر الحار",
    "cost": 13.05,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN118",
    "name": "[LZN118] ZIA TOSTER TURKISH KABAB JUMBO CARTON 35 GRAMS * 12 PKTتوستر كباب تركي جامبو كرتون",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN119",
    "name": "[LZN119] ZIA TOSTER CREAM AND HERB JUMBO CARTON 35 GRAMS * 12 PKTعلبة توستر جامبو من الكريمة والأعشاب",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN120",
    "name": "[LZN120] ZIA ECLAIRS MILK TOFFEE POUCH 800 GRAMS * 12 PKTكيس حلوى التوفي بالحليب من إكلير",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN121",
    "name": "[LZN121] ZIA ECLAIRS CHOCOLATE TOFFEE POUCH 800 GRAMS (1X12X114)  * 12 PKTكيس إكلير بنكهة الشوكولاتة والتوفي",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN122",
    "name": "[LZN122] ZIA ECLAIRS COFFEE TOFFEE POUCH 800 GRAMS (1X12X114) * 12 PKTكيس إكلير بنكهة القهوة والتوفي",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN123",
    "name": "[LZN123] ZIA ECLAIRS CARAMEL TOFFEE POUCH 800 GRAMS (1X12X114) * 12 PKTكيس حلوى الكراميل والتوفي من إكلير",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN124",
    "name": "[LZN124] ZIA ECLAIRS PEANUT BUTTER TOFFEE POUCH 800 GRAMS (1X12X114) * 12 PKTكيس إكلير بنكهة زبدة الفول السوداني والتوفي",
    "cost": 0,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN125",
    "name": "[LZN125] ZIA LOLLIPOP POPSHOP MIX 250 GRAMS (1X24X18) * 24 PKTمزيج متجر مصاصات البوب",
    "cost": 83.47,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN126",
    "name": "[LZN126] ZIA LOLLIPOP KING POP CENTER FILLED MIX 250 GRAMS (1X24X15) * 24 PKTمزيج لوليبوب كينج بوب المحشو بالمركز",
    "cost": 83.47,
    "pack": null,
    "unit": "PKT"
  },
  {
    "code": "LZN127",
    "name": "[LZN127] ZIA SWEET LOVE CANDY MIX (800 GRAM) * 12 PKT مزيج حلوى زيا سويت لوف",
    "cost": 114.79,
    "pack": 12,
    "unit": "PKT"
  }
];
