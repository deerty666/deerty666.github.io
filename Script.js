/* ====== بيانات الفروع - يرجى تعديل أرقام الواتساب والأسماء حسب الرغبة ====== */
const BRANCH_CONFIG = {
    'branch1': { 
        whatsapp: '966112022358', // ⭐️ رقم واتساب فرع الرياض (كمثال)
        name: 'لبن الأحمدية', // اسم الفرع في الرسائل وعنوان الصفحة
        deliveryFee: 5,
    },
    'branch2': {
        whatsapp: '966112022358', // ⚠️ يرجى تغيير رقم الواتساب لفرع جدة
        name: 'شمال الرياض مخرج ٦', 
        deliveryFee: 5, 
    },
    'branch3': {
        whatsapp: '966500535160', // ⚠️ يرجى تغيير رقم الواتساب لفرع مكة
        name: 'الروضة خالد بن الوليد', 
        deliveryFee: 5,
    }
};

/* ====== متغير لتحديد الفرع الحالي من الرابط ====== */
let currentBranchId = 'branch1'; // القيمة الافتراضية
const urlParams = new URLSearchParams(window.location.search);
if (urlParams.has('branch')) {
    currentBranchId = urlParams.get('branch');
}
const currentBranch = BRANCH_CONFIG[currentBranchId] || BRANCH_CONFIG['branch1'];
document.title = `قائمة سحايب ديرتي - فرع ${currentBranch.name}`;
/* ====== الترجمة الإنجليزية لأسماء المنتجات ====== */
const ENGLISH_NAMES = {
    "حبة شواية": "Whole Grilled Chicken",
    "نص شواية بالرز": "Half Grilled Chicken with Rice",
    "ربع دجاج": "Quarter Chicken",
    "نصف دجاج (ساده بدون رز شوايه آو مضبي آو مندي)": "Half Chicken - Grilled, Madhbi or Mandi",

    "حبة مظبي": "Whole Madhbi Chicken",
    "نص مظبي": "Half Madhbi Chicken",

    "حبه مندي": "Whole Mandi Chicken",
    "نص مندي": "Half Mandi Chicken",

    "حبه مدفون": "Whole Madfoon Chicken",
    "نص مدفون": "Half Madfoon Chicken",

    "حبه مقلوبه": "Whole Maqluba Chicken",
    "نص دجاج مقلوبه": "Half Maqluba Chicken",

    "حبه دجاج مضغوط": "Whole Pressed Chicken",
    "نص حبه مضغوط": "Half Pressed Chicken",

    "دجاج زربيان حبه": "Whole Zurbian Chicken",
    "نص حبه زربيان": "Half Zurbian Chicken",

    "تيس مندي كامل": "Whole Mandi Goat",
    "نص تيس مندي": "Half Mandi Goat",
    "ربع تيس مندي": "Quarter Mandi Goat",
    "نفر لحم مندي": "Mandi Meat Serving",
    "نفر حاشي مكموت": "Camel Meat Serving",
    "نفر برمه لحم هرفي مع المرق": "Haruf Meat Pot with Gravy",

    "كباب لحم": "Meat Kebab",
    "كباب دجاج": "Chicken Kebab",
    "اوصال لحم": "Meat Ousal",
    "شيش طاووق": "Chicken Shish Tawook",
    "مشكل فاخر على الأرز32 سيخ": "Premium Mixed Grill with Rice - 32 Skewers",
    "مشكل مشاوي": "Mixed Grill",

    "نفر رز شعبي": "Traditional Rice",
    "نفر رز بشاور": "Basmati Rice",
    "نفر رز مندي": "Mandi Rice",

    "ببسي": "Pepsi",
    "حمضيات": "Citrus",
    "سفن اب": "7UP",
    "لبن المراعي": "Almarai Laban",
    "لبن القريه": "Al Qariah Laban",

    "ملوخيه": "Molokhia",
    "باميه": "Okra",
    "مشكل خضار": "Mixed Vegetables",
    "مشكل فران": "Mixed Oven Vegetables",
    "مسقع": "Moussaka",
    "شوربة": "Soup",
    "جريش": "Jareesh",
    "قرصان": "Qursan",

    "ورق عنب": "Stuffed Grape Leaves",
    "سلطه خضار": "Vegetable Salad",
    "خيار ولبن": "Cucumber with Yogurt",
    "حمص": "Hummus",
    "متبل": "Moutabal",
    "تبوله": "Tabbouleh",
    "سلطه روسيه": "Russian Salad",
    "سلطه امريكيه": "American Salad",
    "مشكل مقبلات": "Mixed Appetizers",
    "طحينه": "Tahini",
    "سلطه حار": "Spicy Salad",

    "كنافه قشطه": "Cream Kunafa",
    "كنافه جلاكسي": "Galaxy Kunafa",
    "كنافه نوتيلا": "Nutella Kunafa"
};
/* ====== بيانات المنيو - تم تحديث جميع مسارات الصور إلى صيغة WEBP وباسم قصير (مثال: /Dirty55/sh01.webp) ====== */
const menuData = [
    // 1. القسم الجديد: الكل
    { 
        section:"الكل", 
        sectionImg: "logo-bg1.webp", // صورة عامة
        items:[] 
    },
    { 
        section:"الشوايه", 
        sectionImg: "sh01.webp", // صورة القسم
        items:[
            // الوجبة 1
            {id:"sh1", img:"sh01.webp", name:"حبة شواية", basePrice:48, availableIn: ['branch1','branch2', 'branch3'], options:[ 
                {name:"رز شعبي", price:0},
                {name:"رز بشاور", price:2},
                {name:"رز مندي", price:2},
                {name:"رز مثلوثه", price:2}
            ]},
            // الوجبة 2: تم تغيير اسمها
            {id:"sh2", img:"sh01.webp", name:"نص شواية بالرز", basePrice:24, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"رز شعبي", price:0},
                {name:"رز بشاور", price:1},
                {name:"رز مندي", price:1},
                {name:"رز مثلوثه", price:1}
            ]},

            // الوجبة 3: نص شواية سادة
            {id:"sh3", img:"sh10.webp", name:"ربع دجاج ",
             basePrice:15,
             isBestSeller: false,
             availableIn: ['branch1', 'branch2', 'branch3'], options:[
               {name:"شوايه", price:0},
               {name:"مندي", price:0}  
            ]},
            // الوجبة 4: العرض الاقتصادي الجديد
            {
                id:"sh4", 
                img:"sh20.webp", 
                name:"نصف دجاج (ساده بدون رز شوايه آو مضبي آو مندي)", 
                basePrice:20, 
                isBestSeller: false,
                availableIn: ['branch1', 'branch2', 'branch3'], 
                options:[
                    {name:"شوايه", price:0},
                    {name:"مظبي", price:0},
                    {name:"مندي", price:0}
                ]
            }
        ]
    },
    { 
        section:"المظبي", 
        sectionImg: "md00.webp",
        items:[
            // الوجبة 1
            {id:"md1", img:"md00.webp", name:" حبة مظبي", basePrice:48, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"رز شعبي", price:0},
                {name:"رز بشاور", price:2},
                {name:"رز مندي", price:2},
                {name:"رز مثلوثه", price:2}
            ]},
            // الوجبة 2
            {id:"md2", img:"md00.webp", name:"نص مظبي", basePrice:24, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"رز شعبي", price:0},
                {name:"رز بشاور", price:1},
                {name:"رز مندي", price:1},
                {name:"رز مثلوثه", price:1}
            ]}
        ]
    },
    { 
        section:"مندي", 
        sectionImg: "mn00.webp",
        items:[
            // الوجبة 1
            {id:"mn1", img:"mn00.webp", name:" حبه مندي", basePrice:48, availableIn: ['branch1','branch2', 'branch3'], options:[ 
                {name:"رز شعبي", price:0},
                {name:"رز بشاور", price:2},
                {name:"رز مندي", price:2},
                {name:"رز مثلوثه", price:2}
            ]},
            // الوجبة 2
            {id:"mn2", img:"mn00.webp", name:"نص مندي", basePrice:24, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"رز شعبي", price:0},
                {name:"رز بشاور", price:1},
                {name:"رز مندي", price:1},
                {name:"رز مثلوثه", price:1}
            ]}
        ]
    },
    { 
        section:" مدفون", 
        sectionImg: "mf00.webp",
        items:[
            // الوجبة 1
            {id:"mdf1", img:"mf01.webp", name:"حبه مدفون", basePrice:48, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"رز شعبي", price:0},
                {name:"رز بشاور", price:2},
                {name:"رز مندي", price:2},
                {name:"رز مثلوثه", price:2}
            ]},
            // الوجبة 2
            {id:"mdf2", img:"mf00.webp", name:"نص مدفون", basePrice:24, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"رز شعبي", price:0},
                {name:"رز بشاور", price:1},
                {name:"رز مندي", price:1},
                {name:"رز مثلوثه", price:1}
            ]}
        ]
    },
    { 
        section:"مقلوبه", 
        sectionImg: "mq00.webp",
        items:[
            // الوجبة 1
            {id:"mq1", img:"mq00.webp", name:" حبه مقلوبه ", basePrice:50, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"رز شعبي", price:0}]},
            // الوجبة 2
            {id:"mq2", img:"mq00.webp", name:"نص دجاج مقلوبه", basePrice:25, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"رز شعبي", price:0}]}
        ]
    },
    { 
        section:"مضغوط", 
        sectionImg: "mg00.webp",
        items:[
            // الوجبة 1
            {
                id:"mg1", 
                img:"mg00.webp", 
                name:"حبه دجاج مضغوط ", 
                basePrice:50, 
             
                availableIn: ['branch1', 'branch2', 'branch3'], 
                options:[{name:"رز مضغوط", price:0}]
            }, 
            // الوجبة 2
            {id:"mg2", img:"mg00.webp", name:"نص حبه مضغوط", basePrice:25, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"رز مضغوط", price:0}]}
        ]
    },
    { 
        section:"زربيان", 
        sectionImg: "zb00.webp",
        items:[
            // الوجبة 1
            {id:"zb1", img:"zb00.webp", name:"دجاج زربيان حبه", basePrice:50, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"رز زربيان", price:0}]},
            // الوجبة 2
            {id:"zb2", img:"/zb00.webp", name:"نص حبه زربيان", basePrice:25, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"رز زربيان", price:0}]}
        ]
    },
    { 
        section:"قسم اللحوم", 
        sectionImg: "me01.webp",
        items:[
            // الوجبة 1
            {
                id:"t1", 
                img:"me01.webp", 
                name:"تيس مندي كامل", 
                basePrice:1550, 
                isAvailable: true, 
                availableIn: ['branch1', 'branch2', 'branch3'], 
                options:[ 
                    {name:"رز شعبي", price:0},
                    {name:"رز بشاور", price:50},
                    {name:"رز مندي", price:50}
                ]
            },
            // الوجبة 2
            {id:"t2", img:"me02.webp", name:"نص تيس مندي", basePrice:750, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"رز شعبي", price:0},
                {name:"رز بشاور", price:25},
                {name:"رز مندي", price:25}
            ]},
            // الوجبة 3
            {id:"t3", img:"me03.webp", name:"ربع تيس مندي", basePrice:375, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"رز شعبي", price:0},
                {name:"رز بشاور", price:13},
                {name:"رز مندي", price:13}
            ]},
            // الوجبة 4
            {id:"t4", img:"me04.webp", name:"نفر لحم مندي", basePrice:100, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"رز شعبي", price:0},
                {name:"رز بشاور", price:0},
                {name:"رز مندي", price:0}
            ]},
            // الوجبة 5 (حاشي مكموت - خصم)
            {
                id:"t5", 
                img:"me05.webp", 
                name:"نفر حاشي مكموت", 
                basePrice:59, 
                isBestSeller: true, 
                branchDiscounts: { 
                    'branch1': 50,
                    'branch2': 50,
                    'branch3': 50
                },
                availableIn: ['branch1', 'branch2', 'branch3'],
                options: [
                    { name: "رز شعبي", price: 0 },
                    { name: "رز بشاور", price: 3 }, 
                    { name: "رز مندي", price: 3 }
                ]
            },
            // الوجبة 6 (برمه لحم - خصم وأكثر مبيعاً)
            {
                id:"t6",
                img:"me06.webp", 
                name:"نفر برمه لحم هرفي مع المرق",
                basePrice:80, 
                isBestSeller: true, 
                branchDiscounts: { 
                    'branch1': 68,
                    'branch2': 68,
                    'branch3': 68
                },
                availableIn: ['branch1', 'branch2', 'branch3'],
                options:[
                    { name: "رز شعبي", price: 0 },
                    { name: "رز بشاور", price: 0 },
                    { name: "رز مندي", price: 0 }
                ]
            }
        ]
    },
    { 
        section:"المشويات", 
        sectionImg: "gr00.webp",
        // تم تحديد توافر قسم المشويات لفرع الرياض (branch1) فقط
        sectionAvailableIn: ['branch1', 'branch2'], 
        items:[
            // الوجبة 1
            {
                id:"gr1",
                img:"gr01.webp",
                name:"كباب لحم",
                basePrice:0,
                availableIn:['branch1', 'branch2'],// مقيد بـ branch1
                options:[
                    {name:"نفر", price:38},
                    {name:"نص كيلو", price:76},
                    {name:"كيلو", price:150}
                ]
            },
            // الوجبة 2
            {
                id:"gr2",
                img:"gr02.webp",
                name:"كباب دجاج",
                basePrice:0,
                availableIn:['branch1', 'branch2'],// مقيد بـ branch1
                options:[
                    {name:"نفر", price:30},
                    {name:"نص كيلو", price:60},
                    {name:"كيلو", price:120}
                ]
            },
            // الوجبة 3
            {
                id:"gr3",
                img:"gr03.webp",
                name:"اوصال لحم",
                basePrice:0,
                availableIn:['branch1', 'branch2'], // مقيد بـ branch1
                options:[
                    {name:"نفر", price:45},
                    {name:"نص كيلو", price:90},
                    {name:"كيلو", price:180}
                ]
            },
            // الوجبة 4
            {
                id:"gr4",
                img:"gr04.webp",
                name:"شيش طاووق",
                basePrice:0,
                availableIn:['branch1', 'branch2'], // مقيد بـ branch1
                options:[
                    {name:"نفر", price:30},
                    {name:"نص كيلو", price:60},
                    {name:"كيلو", price:120}
                ]
            },
            
            {
                id:"gr5",
                img:"gr07.jpg",
                name:"مشكل فاخر على الأرز32 سيخ",
                basePrice:300,
                isBestSeller: true, 
                availableIn:['branch1', 'branch2'], // مقيد بـ branch1
                options:[
                    {name:"تامين صحن", price:30},
                    
         
                ]
            },
            // الوجبة 5 (مشكل مشاوي - أكثر مبيعاً)
            {
                id:"gr6",
                img:"gr05.webp",
                name:"مشكل مشاوي",
                basePrice:0,
                isBestSeller: true, 
                availableIn:['branch1', 'branch2'], // مقيد بـ branch1
                options:[
                    {name:"نفر", price:35},
                    {name:"نص كيلو", price:70},
                    {name:"كيلو", price:130}
                ]
            }
        ]
    },
    { 
        section:"الأطباق الجانبية", 
        sectionImg: "si00.webp",
        items:[
              // الوجبة 3 // الوجبة 5
            {id:"side7", img:"si05.webp", name:"نفر رز شعبي", basePrice:10, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"نفر", price:0}]},
            // الوجبة 6
            {id:"side8", img:"si06.webp", name:"نفر رز بشاور", basePrice:10, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"نفر", price:0}]},
            // الوجبة 7
            {id:"side9", img:"si07.webp", name:"نفر رز مندي", basePrice:10, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"نفر", price:0}]}
        ]
    },
    { 
        section:"المشروبات", 
        sectionImg: "dr00.webp",
        items:[
            // الوجبة 1
            {id:"bev-p", img:"dr01.webp", name:"ببسي", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"صغير", price:3},
                {name:"وسط", price:6},
                {name:"كبير", price:9}
            ]},
            // الوجبة 2
            {id:"bev-h", img:"dr02.webp", name:"حمضيات", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"صغير", price:3},
                {name:"وسط", price:6},
                {name:"كبير", price:9}
            ]},
            // الوجبة 3
            {id:"bev-s", img:"dr03.webp", name:"سفن اب", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"صغير", price:3},
                {name:"وسط", price:6},
                {name:"كبير", price:9}
            ]},
            // الوجبة 4
            {id:"bev-m", img:"dr04.webp", name:"لبن المراعي", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"صغير", price:2},
                {name:"وسط", price:6},
                {name:"كبير", price:11}
            ]},
            // الوجبة 5
            {id:"bev-q", img:"dr05.webp", name:"لبن القريه", basePrice:3, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"عبوة", price:0}]}
        ]
    },
    { 
        section:"الايدامات", 
        sectionImg: "ed00.webp",
        items:[
            // الوجبة 1
            {id:"eid1", img:"ed01.webp", name:"ملوخيه", basePrice:10, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"صحن", price:0}]},
            // الوجبة 2
            {id:"eid2", img:"ed02.webp", name:"باميه", basePrice:10, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"صحن", price:0}]},
            // الوجبة 3
            {id:"eid3", img:"ed03.webp", name:"مشكل خضار", basePrice:10, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"صحن", price:0}]},
            // الوجبة 4
            {id:"eid4", img:"ed04.webp", name:"مشكل فران", basePrice:10, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"صحن", price:0}]},
            // الوجبة 5
            {id:"eid5", img:"ed05.webp", name:"مسقع", basePrice:12, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"صحن", price:0}]},
            // الوجبة الجديدة: شوربة (أكثر مبيعاً)
            {id:"side0", img:"si08.webp", name:"شوربة", basePrice:8, isBestSeller: true, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"صحن", price:0}]},
            // الوجبة 1: جريش (أكثر مبيعاً)
            {id:"side1", img:"si01.webp", name:"جريش", basePrice:0, isBestSeller: true, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"صغير", price:5}, {name:"كبير", price:10}]},
            // الوجبة 2
            {id:"side3", img:"si02.webp", name:"قرصان", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"صغير", price:5}, {name:"كبير", price:10}]},
          
        ]
    },
    { 
        section:"المقبلات", 
        sectionImg: "ap00.webp",
        items:[
            // الوجبة الجديدة: ورق عنب 
            {id:"app-wrk", img:"ap09.webp", name:"ورق عنب", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"صغير", price:7},
                {name:"كبير", price:12}
            ]},
            // الوجبة 1
            {id:"app-khdar", img:"ap01.webp", name:"سلطه خضار", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"صغير", price:7},
                {name:"وسط", price:13}
            ]},
            // الوجبة 2
            {id:"app-laban", img:"ap02.webp", name:"خيار ولبن", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"صغير", price:7},
                {name:"وسط", price:10}
            ]},
            // الوجبة 3
            {id:"app-homos", img:"ap03.webp", name:"حمص", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"صغير", price:7},
                {name:"وسط", price:13}
            ]},
            // الوجبة 4
            {id:"app-mtbl", img:"ap04.webp", name:"متبل", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"صغير", price:7},
                {name:"وسط", price:13}
            ]},
            // الوجبة 5
            {id:"app-tbole", img:"ap05.webp", name:"تبوله", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"صغير", price:7},
                {name:"وسط", price:13}
            ]},
            // الوجبة 6
            {id:"app-rose", img:"ap06.webp", name:"سلطه روسيه", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"صغير", price:7},
                {name:"وسط", price:13}
            ]},
            // الوجبة 7
            {id:"app-amr", img:"ap07.webp", name:"سلطه امريكيه", basePrice:0, availableIn: ['branch1', 'branch2', 'branch3'], options:[
                {name:"صغير", price:7},
                {name:"وسط", price:13}
            ]},
            // الوجبة 8
            {id:"app-mshkl", img:"ap08.webp", name:"مشكل مقبلات", basePrice:13, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"طبق", price:0}]},
            
            {id:"side5", img:"si03.webp", name:"طحينه", basePrice:3, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"علبه", price:0}]},
            // الوجبة 4
            {id:"side6", img:"si04.webp", name:"سلطه حار", basePrice:3, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"علبه", price:0}]},
           
        ]
    },
    { 
        section:"الكنافه", 
        sectionImg: "kn00.webp",
        sectionAvailableIn: ['branch1', 'branch2', 'branch3'], 
        items:[
            // الوجبة 1
            {id:"kna1", img:"kn00.webp", name:"كنافه قشطه", basePrice:10, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"", price:0}]},
            // الوجبة 2
            {id:"kna2", img:"kn02.webp", name:"كنافه جلاكسي", basePrice:12, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"", price:0}]},
            // الوجبة 3
            {id:"kna3", img:"kn03.webp", name:"كنافه نوتيلا", basePrice:12, availableIn: ['branch1', 'branch2', 'branch3'], options:[{name:"", price:0}]}
        ]
    }
];

/* ====== دالة معالجة البيانات لتقديم "الأكثر مبيعاً" في بداية القائمة ====== */
function processMenuData(data) {
    let bestSellers = []; 
    let processedMenuData = []; 

    // 1. المرور على جميع الأقسام والوجبات واستخراج الأكثر مبيعاً
    data.forEach(section => {
        // نتخطى قسم "الكل" لأننا سنقوم بتجميعه لاحقاً
        if (section.section === "الكل") {
            processedMenuData.push(section); 
            return;
        }

        let regularItems = []; 
        
        section.items.forEach(item => {
            // نضيف خاصية actualSection لتذكر القسم الأصلي
            const itemWithSection = {...item, actualSection: item.actualSection || section.section}; 

            if (item.isBestSeller === true) {
                bestSellers.push(itemWithSection);
            } else {
                regularItems.push(itemWithSection);
            }
        });

        // 2. إنشاء نسخة من القسم الأصلي تحتوي فقط على الوجبات المتبقية
        // شرط: إذا كان القسم يحتوي على أي وجبات متبقية، أو كانت لديه خاصية توافر محددة
        if (regularItems.length > 0 || section.sectionAvailableIn) {
            let newSection = {...section, items: regularItems}; 
            processedMenuData.push(newSection);
        }
    });

    // 3. إنشاء قسم جديد خاص بالأكثر مبيعاً وإضافته في البداية
    if (bestSellers.length > 0) {
        let bestSellerSection = {
            section: "الأكثر مبيعاً 🏆", 
            sectionImg: "/Dirty55/best_seller_icon.webp", 
            items: bestSellers,
            sectionAvailableIn: ['branch1', 'branch2', 'branch3'] 
        };
        // إضافة قسم الأكثر مبيعاً بعد قسم "الكل" مباشرة
        processedMenuData.splice(1, 0, bestSellerSection);
    }
    
    // 4. إرجاع مصفوفة البيانات الجديدة والمعالجة
    return processedMenuData;
}

// نستخدم الدالة الجديدة لمعالجة القائمة مرة واحدة
const processedMenuData = processMenuData(menuData); 


/* ====== متغيرات PWA و SearchBar ====== */
let selectedOptions = [];
let selectedQty = 1;
let currentSection = processedMenuData[0].section; // استخدام البيانات المعالجة لتحديد القسم الحالي
const installAppBtn = document.getElementById('installAppBtn');
const searchBar = document.getElementById('searchBar');


/* ====== سلة الطلبات والعناصر ====== */
const dynamicSuggestionRules = {
    "شواية": ["المقبلات","الايدامات"],
    "مظبي": ["المقبلات","الايدامات"],
    "مندي": ["المقبلات","الايدامات"],
    "مدفون": ["المقبلات","الايدامات"],
    "مقلوبه": ["المقبلات","الايدامات"],
    "مضغوط": ["المقبلات","المقبلات"],
    "زربيان": ["المقبلات","الايدامات"],
    "رز": ["المقبلات","الايدامات"],
    "مشويات": ["المقبلات"],
    "كنافه": ["المشروبات"],
};

let cart = [];
try {
    const savedCart = JSON.parse(localStorage.getItem('deerty_cart') || '[]');
    if (Array.isArray(savedCart)) cart = savedCart.filter(i => i && i.name && Number(i.qty) > 0);
} catch (e) { cart = []; }
const sectionsEl = document.getElementById('sections');
const menuList = document.getElementById('menuList');
const cartBtn = document.getElementById('cartBtn');


const cartCount = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsEl = document.getElementById('cartItems');
const totalBreakdownEl = document.getElementById('totalBreakdown'); 
const sendWhatsapp = document.getElementById('sendWhatsapp');
const clearCart = document.getElementById('clearCart');

// 📍 عناصر تحديد الموقع (جديد)
const getLocationBtn = document.getElementById('getLocationBtn');
const locationStatus = document.getElementById('locationStatus');
let userLocation = null; // لتخزين إحداثيات الموقع (Lat, Lng)

/* Option modal */
const optionModal = document.getElementById('optionModal');
const modalTitle = document.getElementById('modalTitle');
const modalOptions = document.getElementById('modalOptions');
const modalConfirm = document.getElementById('modalConfirm');
const itemNoteInput = document.getElementById('itemNote'); 

let selectedItem = null;
let selectedOption = null;
let selectedItemImage = null; // 🚀 NEW: لتخزين مرجع صورة المنتج المختار (للتأثير)


/* ====== عربي / English ====== */
let lang = 'ar';
try { lang = localStorage.getItem('deerty_lang') === 'en' ? 'en' : 'ar'; } catch (e) {}
const SECTION_EN = {
  'الكل':'All Items','الأكثر مبيعاً':'Best Sellers','الأكثر مبيعًا':'Best Sellers','الاكثر مبيعا':'Best Sellers','الشوايه':'Grilled Chicken','المظبي':'Madhbi',
  'مندي':'Mandi',' مدفون':'Madfoon','مقلوبه':'Maqluba','مضغوط':'Pressed Rice','زربيان':'Zurbian',
  'قسم اللحوم':'Meat','المشويات':'Grills','الايدامات':'Stews','المقبلات':'Appetizers',
  'الأطباق الجانبية':'Side Dishes','المشروبات':'Drinks','الكنافه':'Kunafa'
};
const BRANCH_EN = {branch1:'Laban Al-Ahmadiya',branch2:'North Riyadh Exit 6',branch3:'Al Rawdah, Khalid Bin Al Walid'};
const T = {
  ar:{currency:'ريال',add:'أضف للسلة',unavailable:'غير متوفر مؤقتاً ⛔',best:'الأكثر مبيعاً 🏆',save:'وفّر',
    from:'ابتداءً من',search:'ابحث عن وجبة سريعة أو صنف...',branchNow:'الفرع الحالي',change:'تغيير ⌄',
    pickup:'🏪 استلام من الفرع',delivery:'🚚 توصيل — 5 ريال',cart:'السلة',contact:'تواصل معنا',install:'تثبيت التطبيق',
    cartTitle:'سلة الطلبات',backMenu:'الرجوع للقائمة',step1:'الخطوة ١ من ٢ — أصنافك',step2:'الخطوة ٢ من ٢ — معلوماتك ونوع الطلب',
    name:'👤 اسم العميل <small>(اختياري)</small>',namePh:'اكتب اسمك',phone:'📱 رقم الجوال <small>(اختياري)</small>',
    orderType:'نوع الطلب <span>*</span>',pickupShort:'استلام',deliveryShort:'توصيل <span class="cost">5 ريال</span>',
    updateLoc:'📍 تحديث الموقع',addressPh:'العنوان / ملاحظات التوصيل (الحي، الشارع، أقرب معلم)',
    continueBtn:'متابعة إتمام الطلب ←',clear:'مسح السلة',send:'إرسال الطلب عبر واتساب',backItems:'رجوع للأصناف',
    subtotal:'إجمالي المنتجات:',fee:'رسوم التوصيل:',total:'الإجمالي النهائي:',del:'حذف',
    empty:'🛒<br>سلتك فارغة<br><small>اختر وجبتك من المنيو وستظهر هنا</small>',
    complete:'🍽️ أكمل وجبتك',addPlus:'أضف +',confirm:'تأكيد',notePh:'ملاحظات خاصة على هذا الصنف (مثل: بدون ملح، فلفل خفيف)...',
    open:'🟢 مفتوح حتى 12 ليلاً',closed:'🔴 مغلق — يفتح 10 صباحاً',info:' • 🚚 توصيل 5 ريال • 🏪 استلام مجاناً',
    errEmpty:'⚠️ سلتك فارغة، اختر وجبة أولاً',errType:'⚠️ فضلاً اختر نوع الطلب أولاً: توصيل أو استلام من الفرع',
    errPhone:'⚠️ فضلاً اكتب رقم جوال سعودي صحيح يبدأ بـ 05 ويتكون من 10 أرقام',
    added:n=>`✅ أُضيف «${n}» إلى السلة`,noResults:q=>`لا توجد نتائج لـ "${q}". جرّب كلمة أخرى.`,
    qty:'الكمية',note:'ملاحظة',share:'مشاركة',priceAtChoice:'السعر عند الاختيار',
    locWait:'📡 جاري تحديد موقعك، انتظر لحظات ثم أرسل الطلب',
    locMissing:'⚠️ لم يتحدد موقعك بعد. فعّل الموقع أو اكتب العنوان يدويًا',
    locOk:'✅ تم تحديد موقعك بنجاح',locAcc:a=>`📍 دقة الموقع: ${a} متر`,locMap:'🗺️ فتح الموقع على الخريطة',
    locRetry:'📍 حاول تحديد الموقع مرة أخرى',locFail:'❌ تعذر تحديد الموقع',
    locDenied:'🚫 تم رفض صلاحية الموقع. افتح إعدادات الموقع واسمح للموقع باستخدام GPS.',
    locNoGps:'❌ تعذر الحصول على إحداثيات GPS من الجهاز.',
    locTimeout:'⏱️ تأخر GPS في تحديد الموقع. تأكد من تشغيل الموقع ثم حاول مرة أخرى.',
    locUnsupported:'❌ جهازك أو المتصفح لا يدعم تحديد الموقع.',
    locHttps:'❌ تحديد الموقع يحتاج اتصال HTTPS.<br>افتح الموقع من رابط HTTPS.',
    locFinding:'📡 جاري تحديد موقعك الحقيقي من GPS...',locFindingShort:'📡 جاري تحديد الموقع...',
    locImproving:a=>`📡 تم العثور على GPS...<br>دقة القراءة الحالية: ${a} متر<br>🔄 جاري محاولة تحسين الدقة...`,
    locRetry2:'📡 لم تصل قراءة GPS الأولى...<br>🔄 محاولة ثانية...',
    pushThanks:'شكراً لك! تم طلب إذن الإشعارات بنجاح 🔔',
    iosInstall:'لتثبيت ديرتي: افتح الموقع في Safari، اضغط مشاركة، ثم إضافة إلى الشاشة الرئيسية.',
    noWhatsapp:'تعذر تحديد رقم واتساب الفرع.',copied:'✅ تم نسخ رابط سحايب ديرتي، شاركه مع أصدقائك',
    copyFail:'تعذر نسخ الرابط، يمكنك نسخه من شريط العنوان.',
    shareTitle:'مطاعم ومطابخ سحايب ديرتي',shareText:b=>`🍽️ جربوا سحايب ديرتي!\nأشهى الوجبات وأفضل العروض.\n📍 الفرع: ${b}\n`,
    enablePush:'📢 اضغط هنا لتفعيل الإشعارات',installApp:'تثبيت التطبيق 📲',iosHow:'طريقة التثبيت 🍏',
    notifTitle:'هل تريد أن يصلك جديد عروضنا؟ 📢',notifBody:'قم بتفعيل الإشعارات لتكون أول من يعلم عند إضافة أطباق جديدة أو خصومات مميزة!',
    notifYes:'نعم، أريد ذلك',notifNo:'لا شكراً',iosTitle:'📱 تثبيت التطبيق على الآيفون',
    iosSteps:'<li>1️⃣ اضغط على زر <strong>المشاركة</strong> <span class="ios-icon">⏏️</span> في الأسفل.</li><li>2️⃣ انزل بالقائمة واختر <strong>"إضافة إلى الصفحة الرئيسية"</strong> <span class="ios-icon">➕</span>.</li><li>3️⃣ اضغط <strong>"إضافة"</strong> في الزاوية العلوية.</li>',
    understood:'مفهوم 👍',noItems:'لا تتوفر وجبات في هذا القسم حالياً.'},
  en:{currency:'SAR',add:'Add to Cart',unavailable:'Temporarily Unavailable ⛔',best:'Best Seller 🏆',save:'Save',
    from:'From',search:'Search for a dish...',branchNow:'Current Branch',change:'Change ⌄',
    pickup:'🏪 Pickup',delivery:'🚚 Delivery — 5 SAR',cart:'Cart',contact:'Contact Us',install:'Install App',
    cartTitle:'Your Cart',backMenu:'Back to Menu',step1:'Step 1 of 2 — Your Items',step2:'Step 2 of 2 — Your Details',
    name:'👤 Your Name <small>(optional)</small>',namePh:'Enter your name',phone:'📱 Mobile Number <small>(optional)</small>',
    orderType:'Order Type <span>*</span>',pickupShort:'Pickup',deliveryShort:'Delivery <span class="cost">5 SAR</span>',
    updateLoc:'📍 Update Location',addressPh:'Address / delivery notes (district, street, landmark)',
    continueBtn:'Continue to Checkout →',clear:'Clear Cart',send:'Send Order via WhatsApp',backItems:'Back to Items',
    subtotal:'Subtotal:',fee:'Delivery Fee:',total:'Total:',del:'Remove',
    empty:'🛒<br>Your cart is empty<br><small>Pick a dish from the menu and it will show here</small>',
    complete:'🍽️ Complete Your Meal',addPlus:'Add +',confirm:'Confirm',notePh:'Notes for this item (e.g. no salt, mild spice)...',
    open:'🟢 Open until 12 AM',closed:'🔴 Closed — opens 10 AM',info:' • 🚚 Delivery 5 SAR • 🏪 Free Pickup',
    errEmpty:'⚠️ Your cart is empty, pick a dish first',errType:'⚠️ Please choose Pickup or Delivery first',
    errPhone:'⚠️ Please enter a valid Saudi mobile starting with 05 (10 digits)',
    added:n=>`✅ Added “${n}” to cart`,noResults:q=>`No results for "${q}". Try another word.`,
    qty:'Quantity',note:'Note',share:'Share',priceAtChoice:'Price on selection',
    locWait:'📡 Locating you, wait a moment then send your order',
    locMissing:'⚠️ Your location is not set yet. Enable location or type your address',
    locOk:'✅ Location found successfully',locAcc:a=>`📍 Accuracy: ${a} m`,locMap:'🗺️ Open location on map',
    locRetry:'📍 Try locating again',locFail:'❌ Could not determine location',
    locDenied:'🚫 Location permission denied. Allow GPS in your site settings.',
    locNoGps:'❌ Could not get GPS coordinates from your device.',
    locTimeout:'⏱️ GPS is taking too long. Make sure location is on and try again.',
    locUnsupported:'❌ Your device or browser does not support location.',
    locHttps:'❌ Location needs an HTTPS connection.<br>Open the site via HTTPS.',
    locFinding:'📡 Finding your real GPS location...',locFindingShort:'📡 Locating...',
    locImproving:a=>`📡 GPS found...<br>Current accuracy: ${a} m<br>🔄 Improving accuracy...`,
    locRetry2:'📡 First GPS reading failed...<br>🔄 Retrying...',
    pushThanks:'Thank you! Notification permission requested 🔔',
    iosInstall:'To install Deerty: open in Safari, tap Share, then Add to Home Screen.',
    noWhatsapp:'Could not determine the branch WhatsApp number.',copied:'✅ Deerty link copied, share it with friends',
    copyFail:'Could not copy the link, copy it from the address bar.',
    shareTitle:'Sahaib Deerty Restaurants',shareText:b=>`🍽️ Try Sahaib Deerty!\nGreat food and offers.\n📍 Branch: ${b}\n`,
    enablePush:'📢 Tap to enable notifications',installApp:'Install App 📲',iosHow:'How to Install 🍏',
    notifTitle:'Want our latest offers? 📢',notifBody:'Enable notifications to be first to know about new dishes and special discounts!',
    notifYes:'Yes, please',notifNo:'No, thanks',iosTitle:'📱 Install on iPhone',
    iosSteps:'<li>1️⃣ Tap the <strong>Share</strong> button <span class="ios-icon">⏏️</span> below.</li><li>2️⃣ Scroll and choose <strong>"Add to Home Screen"</strong> <span class="ios-icon">➕</span>.</li><li>3️⃣ Tap <strong>"Add"</strong> at the top.</li>',
    understood:'Got it 👍',noItems:'No dishes available in this section right now.'}
};
const t = k => T[lang][k];
const itemName = name => lang === 'en'
  ? (ENGLISH_NAMES[String(name).trim().replace(/\s+/g,' ')] || name) : name;
const OPTION_EN = {'رز شعبي':'Shaabi Rice','رز بشاور':'Bashawer Rice','رز مندي':'Mandi Rice','رز مثلوثه':'Mathloutha Rice',
  'رز مضغوط':'Pressed Rice','رز زربيان':'Zurbian Rice','صغير':'Small','وسط':'Medium','كبير':'Large','نفر':'Serving',
  'صحن':'Plate','طبق':'Dish','عبوة':'Pack','علبه':'Box','نص كيلو':'Half Kilo','كيلو':'1 Kilo','شوايه':'Grilled',
  'مندي':'Mandi','مظبي':'Madhbi','تامين صحن':'Plate Deposit'};
const optionName = name => lang === 'en' ? (OPTION_EN[String(name).trim()] || name) : name;
const sectionName = name => lang === 'en' ? (SECTION_EN[name] || name) : (name === 'الكل' ? 'كل الأصناف' : name);

function applyLanguage() {
  document.documentElement.lang = lang === 'en' ? 'en' : 'ar';
  document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
  const set = (sel, html) => { const el = document.querySelector(sel); if (el) el.innerHTML = html; };
  const setText = (sel, txt) => { const el = document.querySelector(sel); if (el) el.textContent = txt; };
  setText('#langToggle', lang === 'en' ? '🌐 عربي' : '🌐 English');
  const bl=document.getElementById('branchLabel'); if(bl) bl.innerHTML='<svg class="pin-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" fill="#E8C065"/><circle cx="12" cy="10" r="2.6" fill="#1A1512"/></svg>'+t('branchNow');
  setText('#changeBranchBtn', t('change'));
  setText('#currentBranchName', lang === 'en' ? (BRANCH_EN[currentBranchId] || currentBranch.name) : currentBranch.name);
  document.querySelectorAll('.branch-option').forEach(el => {
    el.textContent = lang === 'en' ? (BRANCH_EN[el.dataset.branch] || el.textContent)
      : (BRANCH_CONFIG[el.dataset.branch]?.name || el.textContent);
  });
  const info = document.querySelector('.order-info-line');
  if (info) info.innerHTML = '<span id="openStatus"></span>' + t('info');
  if (typeof updateOpenStatus === 'function') updateOpenStatus();
  setText('[data-order-type="pickup"]', t('pickup'));
  setText('[data-order-type="delivery"]', t('delivery'));
  const sb = document.getElementById('searchBar'); if (sb) sb.placeholder = t('search');
  setText('.cart-header > div', t('cartTitle'));
  setText('#closeCartBtn span:first-child', t('backMenu'));
  set('label[for="customerName"]', t('name'));
  set('label[for="customerPhone"]', t('phone'));
  const cn = document.getElementById('customerName'); if (cn) cn.placeholder = t('namePh');
  set('.order-type-title', t('orderType'));
  set('label[for="deliveryTypePickup"] span', t('pickupShort'));
  set('label[for="deliveryTypeDelivery"] > span', t('deliveryShort'));
  setText('#getLocationBtn', t('updateLoc'));
  const ma = document.getElementById('manualAddress'); if (ma) ma.placeholder = t('addressPh');
  setText('#toStep2Btn', t('continueBtn'));
  setText('#clearCart', t('clear'));
  setText('#sendWhatsapp', t('send'));
  setText('#backStep1Btn', t('backItems'));
  setText('#bottomContactBtn small', t('contact'));
  setText('#bottomInstallBtn small', t('install'));
  setText('#modalConfirm', t('confirm'));
  const note = document.getElementById('itemNote'); if (note) note.placeholder = t('notePh');
  setText('#enableIosPush', t('enablePush'));
  setText('#installAppBtn', t('installApp'));
  setText('#iosHelpBtn', t('iosHow'));
  setText('.notification-content h3', t('notifTitle'));
  setText('.notification-content p', t('notifBody'));
  setText('#allowNotifications', t('notifYes'));
  setText('#denyNotifications', t('notifNo'));
  setText('#iosInstallBanner h3', t('iosTitle'));
  set('#iosInstallBanner .ios-steps', t('iosSteps'));
  setText('#iosInstallBanner button', t('understood'));
  setText('#bottomShareBtn span:last-child', t('share'));
  const qtyLabel = document.getElementById('qtyLabel'); if (qtyLabel) qtyLabel.textContent = t('qty');
  if (typeof showCartStep === 'function') showCartStep(typeof cartStep !== 'undefined' ? cartStep : 1);
  renderSections();
  renderCart();
}

/* ====== Render sections ====== */
function renderSections(){
    sectionsEl.innerHTML = '';
    processedMenuData.forEach((sec,idx)=>{
        // منطق إخفاء القسم بالكامل 
        if (sec.section !== "الكل" && sec.sectionAvailableIn && !sec.sectionAvailableIn.includes(currentBranchId)) {
            return; // يتم تخطي هذا القسم إذا لم يكن متوفراً في الفرع الحالي
        }

        // تحديد اسم العرض: "فرع الرياض" لقسم "الكل" فقط، واسم القسم للأقسام الأخرى
        const sectionDisplayName = sectionName(sec.section);

        const card = document.createElement('div');
        card.className = 'sec-card';
        card.innerHTML = `
            <img src="${sec.sectionImg}" alt="${sec.section}" loading="lazy" decoding="async" onerror="this.style.opacity=.35">
            <div class="sec-name">${sectionDisplayName}</div>
        `;

        if(sec.section === currentSection) card.classList.add('active'); 

        card.onclick=()=>{
            document.querySelectorAll('.sec-card').forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            currentSection = sec.section;
            renderMenu(currentSection);
            searchBar.value = ''; 
        };
        sectionsEl.appendChild(card);
    });
    renderMenu(currentSection);
}


/* ====== Render menu - تطبيق الخصم الخاص بالفرع (واستخدام processedMenuData) ====== */
function renderMenu(sectionName, searchTerm = ''){
    menuList.innerHTML='';
    let itemsToRender = [];
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if(normalizedSearch || sectionName === "الكل") {
        itemsToRender = processedMenuData.flatMap(sec => 
            sec.section !== "الكل" ? 
            sec.items.map(item => ({...item, actualSection: item.actualSection || sec.section})) : 
            []
        );
    } else {
        // استخدام processedMenuData للعثور على القسم
        const sec = processedMenuData.find(s=>s.section===sectionName); 
        if(!sec) return;
        itemsToRender = sec.items;
    }

    // تصفية الوجبات حسب توافرها في الفرع الحالي
    const branchFilteredItems = itemsToRender.filter(item => {
        // تحقق مما إذا كانت الوجبة متوفرة في الفرع المحدد حالياً
        return item.availableIn && Array.isArray(item.availableIn) && item.availableIn.includes(currentBranchId);
    });

    const normalizeArabic = t => String(t || '').toLowerCase()
        .replace(/[إأآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
        .replace(/[ً-ٰٟ]/g, '').replace(/ـ/g, '').trim();
    const normalizedQuery = normalizeArabic(normalizedSearch);
    const filteredItems = branchFilteredItems.filter(item => {
        return normalizeArabic(item.name).includes(normalizedQuery);
    });

    if(filteredItems.length === 0 && normalizedSearch.length > 0) {
        menuList.innerHTML = `<p style="text-align:center; padding: 20px; color: var(--light-text);">${t('noResults')(searchTerm)}</p>`;
        return;
    }

    if (filteredItems.length === 0 && normalizedSearch.length === 0 && sectionName !== "الكل") {
        menuList.innerHTML = `<p style="text-align:center; padding: 20px; color: var(--light-text);">${t('noItems')}</p>`;
        return;
    }

    filteredItems.forEach(item=>{
        const isAvailable = item.isAvailable !== false; 
        // تحديد السعر المخفض الخاص بالفرع الحالي
        const discountedPriceForBranch = item.branchDiscounts ? item.branchDiscounts[currentBranchId] : null;
        // تحديد ما إذا كان هناك خصم يطبق على هذا الفرع
        const hasDiscount = discountedPriceForBranch && discountedPriceForBranch < item.basePrice;
        const isBestSeller = item.isBestSeller === true; 

        let buttonText = t('add');
        let buttonAttributes = ""; 
        let cardClassAddition = ""; 
        let bestSellerBadge = ''; 

        if (!isAvailable) {
            buttonText = t('unavailable');
            buttonAttributes = "disabled"; 
            cardClassAddition = " unavailable-card"; 
        } else if (hasDiscount) {
            cardClassAddition = " discount-card"; 
        }

        if (isBestSeller) {
            bestSellerBadge = `<span class="best-seller-badge">${t('best')}</span>`;
        }

        let priceDisplay;
        if (hasDiscount) {
            priceDisplay = `
                <span class="old-price">${item.basePrice} ${t('currency')}</span> 
                <span class="discount-price">${discountedPriceForBranch} ${t('currency')}</span>
                <span class="save-badge">${t('save')} ${item.basePrice - discountedPriceForBranch} ${t('currency')}</span>
            `;
        } else {
            priceDisplay = item.basePrice > 0 ? `${item.basePrice} ${t('currency')}` : 
                (item.options.length > 0 && item.options[0].price > 0 ? `${t('from')} ${item.options[0].price} ${t('currency')}` : `${item.options[0].price} ${t('currency')}`);
        }

        // نستخدم actualSection إذا كانت الوجبة في قسم "الأكثر مبيعاً" أو "الكل"، وإلا نستخدم اسم القسم الحالي
        const displayedSection = item.actualSection || sectionName; 

        const card=document.createElement('div');
        card.className='card' + cardClassAddition; 
        card.innerHTML=`
    <img src="${item.img}" alt="${item.name}" loading="lazy" decoding="async" onerror="this.style.opacity=.35">
    ${bestSellerBadge} 

    <h3 class="item-name-ar">${itemName(item.name)}</h3>
    ${lang === 'ar' && ENGLISH_NAMES[item.name.trim().replace(/\s+/g, ' ')]
      ? `<div class="item-name-en">${ENGLISH_NAMES[item.name.trim().replace(/\s+/g, ' ')]}</div>` : ''}


    ${item.description ? `<div class="item-desc">${item.description}</div>` : ''}

    <div class="price">${priceDisplay}</div>

<button class="add-btn luxury-add-btn" ${buttonAttributes}>
    <span class="luxury-cart-icon">
        <svg viewBox="0 0 24 24">
            <path d="M3 4h2l2.2 10.5a2 2 0 0 0 2 1.5h7.6a2 2 0 0 0 1.9-1.4L21 8H7"/>
            <circle cx="10" cy="20" r="1.5"/>
            <circle cx="18" cy="20" r="1.5"/>
        </svg>
    </span>
    <span>${buttonText}</span>
</button>
`;

        if (isAvailable) {
            card.querySelector('button').onclick = function() {
                const itemForCart = {...item};
                
                // 🚀 NEW: الحصول على مرجع الصورة لبطاقة المنتج الحالية
                const itemImage = card.querySelector('img'); 
                
                // تعيين السعر الأساسي للخصم إذا كان موجوداً لهذا الفرع
                if(hasDiscount){
                    itemForCart.basePrice = discountedPriceForBranch;
                }

                delete itemForCart.actualSection;
                const needsOptions = item.options.length > 1 || (item.options.length === 1 && item.options[0].name !== "");

                if(needsOptions){
                    showOptions(itemForCart, false, itemImage); // 🚀 MODIFIED: تمرير itemImage
                } else {
                    itemNoteInput.value = ''; 
                    showOptions(itemForCart, true, itemImage); // 🚀 MODIFIED: تمرير itemImage
                }
            };
        }
        menuList.appendChild(card);
    });
}


/* ====== Show options modal - لدعم الملاحظات ====== */
// 🚀 MODIFIED: إضافة itemImage للمُعاملات
function showOptions(item, skipOptions = false, itemImage = null){ 
selectedItem = item;
selectedItemImage = itemImage;

// تصفير الكمية عند فتح وجبة جديدة
selectedQty = 1;
updateModalQty();
selectedOption = null;
selectedOptions = [];

    modalTitle.textContent = itemName(item.name);
    itemNoteInput.value = '';

    if(skipOptions || item.options.length === 0){
        modalOptions.style.display = 'none';
    } else {

        modalOptions.style.display = 'block';
        modalOptions.innerHTML='';

        item.options.forEach((opt,index)=>{

            const wrapper = document.createElement('label');
            wrapper.style.display = "flex";
            wrapper.style.alignItems = "center";
            wrapper.style.gap = "8px";
            wrapper.style.marginBottom = "8px";

            const input = document.createElement('input');

            // 🔥 إذا متعدد (رمضان) → checkbox
            if(item.isMultiOption){
                input.type = "checkbox";

                input.onchange = () => {
                    if(input.checked){
                        selectedOptions.push(opt);
                    } else {
                        selectedOptions = selectedOptions.filter(o => o.name !== opt.name);
                    }
                };

            } 
            // 🔥 باقي المنتجات → radio (اختيار واحد)
            else {
                input.type = "radio";
                input.name = "productOption";

                if(index === 0){
                    input.checked = true;
                    selectedOption = opt;
                }

                input.onchange = () => {
                    selectedOption = opt;
                };
            }

            const text = document.createElement('span');
            text.textContent = optionName(opt.name) + (opt.price > 0 ? ` +${opt.price} ${t('currency')}` : '');

            wrapper.appendChild(input);
            wrapper.appendChild(text);
            modalOptions.appendChild(wrapper);
        });
    }

    optionModal.style.display='flex';
}

/* ===== عداد الكمية داخل نافذة الطلب ===== */

const modalQtyBox = document.createElement('div');

modalQtyBox.id = 'modalQuantity';

modalQtyBox.style.cssText = `
    display:flex;
    align-items:center;
    justify-content:space-between;
    margin:18px 0;
    padding:15px;
    border:1px solid #c39e6a;
    border-radius:14px;
    background:#211b16;
    direction:rtl;
`;

modalQtyBox.innerHTML = `
    <strong id="qtyLabel" style="color:#d6b477;font-size:17px">الكمية</strong>

    <div style="display:flex;align-items:center;gap:18px">

        <button type="button" id="qtyMinus"
        style="width:42px;height:42px;border:0;border-radius:10px;background:#c9a365;color:#21170e;font-size:25px">
            −
        </button>

        <strong id="qtyValue"
        style="font-size:24px;color:white;min-width:25px;text-align:center">
            1
        </strong>

        <button type="button" id="qtyPlus"
        style="width:42px;height:42px;border:0;border-radius:10px;background:#c9a365;color:#21170e;font-size:25px">
            +
        </button>

    </div>
`;

itemNoteInput.insertAdjacentElement(
    'beforebegin',
    modalQtyBox
);

function updateModalQty() {
    document.getElementById('qtyValue').innerText = selectedQty;
}

document.getElementById('qtyMinus').onclick = () => {
    if (selectedQty > 1) {
        selectedQty--;
        updateModalQty();
    }
};

document.getElementById('qtyPlus').onclick = () => {
    if (selectedQty < 99) {
        selectedQty++;
        updateModalQty();
    }
};

/* ====== Confirm modal ====== */
optionModal.addEventListener('click', (e) => {
    if (e.target.id === 'optionModal') {
        optionModal.style.display = 'none';
    }
});

modalConfirm.onclick = ()=>{
    if(selectedItem){

        const note = itemNoteInput.value.trim();

        if(selectedItem.isMultiOption){

            addToCart({
                ...selectedItem,
                qty:selectedQty,
                selectedOptions:selectedOptions,
                note: note || null
            });

        } else {

            const optionToSend = selectedOption || 
                (selectedItem.options.length > 0 ? selectedItem.options[0] : null);

            addToCart({
                ...selectedItem,
                qty:selectedQty,
                selectedOption:optionToSend,
                note: note || null
            });
        }

        if (selectedItemImage) {
            flyToCart(selectedItemImage);
        }

        optionModal.style.display='none';
    }
};

/* ====== Cart functions - تم تحديثها لحذف خصائص الفروع عند الإضافة للسلة ====== */
function saveCart(){ 
    localStorage.setItem('deerty_cart',JSON.stringify(cart)); 
    renderCart(); 
}


function flashCartButton() {
    cartBtn.classList.add('flash-cart-btn');
    setTimeout(() => {
        cartBtn.classList.remove('flash-cart-btn');
    }, 400); 
}



function addToCart(item){

    const obj = {...item};

    // حفظ الكمية المطلوبة
    const incomingQty = Number(obj.qty) || 1;

    // حذف خصائص الفروع
    delete obj.branchDiscounts;
    delete obj.isBestSeller;
    delete obj.availableIn;

    // تحديد هوية المنتج وخياراته وملاحظاته
    const optionKey = obj.selectedOption
        ? obj.selectedOption.name
        : '';

    const multiOptionsKey = obj.selectedOptions
        ? obj.selectedOptions.map(o => o.name).sort().join('+')
        : '';

    const key = obj.id +
        '-' + optionKey +
        '-' + multiOptionsKey +
        '-' + (obj.note || '');

    const found = cart.find(i => i.key === key);

    if(found) {
        found.qty = (Number(found.qty) || 0) + incomingQty;
    } else {
        cart.push({
            ...obj,
            qty: incomingQty,
            key: key
        });
    }

    saveCart();
    flashCartButton();
    showToast(t('added')(itemName(obj.name)));
    if (typeof schedulePushPrompt === 'function') schedulePushPrompt(4000);
}

let toastTimer = null;
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// 🚀 ———————————————


/* ====== renderCart - عرض الإجمالي التفصيلي باستخدام رسوم الفرع الحالي ====== */
function renderCart(){
    cartItemsEl.innerHTML='';
    let subtotal = 0;
    let count = 0;
    const branchDeliveryFee = currentBranch.deliveryFee || 0; // رسوم التوصيل من بيانات الفرع

    cart.forEach((it,idx)=>{
        let optionsTotal = 0;

if(it.selectedOptions && it.selectedOptions.length > 0){
    optionsTotal += it.selectedOptions.reduce((sum, opt) => sum + opt.price, 0);
}

if(it.selectedOption){
    optionsTotal += it.selectedOption.price;
}

const price = (it.basePrice || 0) + optionsTotal;
        const row=document.createElement('div');
        row.className='cart-row';

        const noteHtml = it.note ? `<div class="item-note-display">📝 ${t('note')}: ${it.note}</div>` : '';

        row.innerHTML=`
            <div style="flex:1; min-width:0">
                <div style="font-weight:800">${itemName(it.name)}${it.selectedOption && it.selectedOption.name !== 'نفر' && it.selectedOption.name !== 'طبق' && it.selectedOption.name !== 'عبوة'?' — '+optionName(it.selectedOption.name):''}</div>
                <div style="font-size:0.9rem;color:rgba(255,255,255,0.7)">${it.qty} × ${price} ${t('currency')}</div>
                ${noteHtml}
            </div>
            <div class="controls">
                <button onclick="updateQty(${idx},-1)">-</button>
                <div style="min-width:26px;text-align:center">${it.qty}</div>
                <button onclick="updateQty(${idx},1)">+</button>
                <button onclick="removeItem(${idx})" style="margin-left:6px;background:var(--red);color:#fff;padding:6px;border-radius:6px;border:none;cursor:pointer">${t('del')}</button>
            </div>
        `;
        cartItemsEl.appendChild(row);
        subtotal += price*it.qty;
        count += it.qty;
    });

    const deliveryType = document.querySelector('input[name="deliveryType"]:checked')?.value;
    const currentDeliveryFee = (deliveryType === 'delivery' && cart.length > 0) ? branchDeliveryFee : 0;
    let finalTotal = subtotal + currentDeliveryFee;

    // عرض الإجمالي التفصيلي
    totalBreakdownEl.innerHTML = `
        <div class="total-line">
            <span>${t('subtotal')}</span>
            <span>${subtotal} ${t('currency')}</span>
        </div>
        <div class="total-line">
            <span>${t('fee')}</span>
            <span>${currentDeliveryFee} ${t('currency')}</span>
        </div>
        <div class="total-line final-total-line">
            <span>${t('total')}</span>
            <span id="cartTotalBottom">${finalTotal} ${t('currency')}</span>
        </div>
    `;

    cartCount.innerText=count;
    cartCount.style.display=count===0?'none':'inline-block';
    if (cart.length === 0) {
        cartItemsEl.innerHTML = `<div class="empty-cart">${t('empty')}</div>`;
    }
    const cartLabel = document.getElementById('cartLabel');
    if (cartLabel) cartLabel.textContent = count > 0 ? `${finalTotal} ${t('currency')}` : t('cart');
    if (sendWhatsapp) sendWhatsapp.disabled = cart.length === 0;
    const toStep2Btn = document.getElementById('toStep2Btn');
    if (toStep2Btn) toStep2Btn.disabled = cart.length === 0;
    if (clearCart) clearCart.disabled = cart.length === 0;
    localStorage.setItem('deerty_cart',JSON.stringify(cart));
    renderCartSuggestions(); // 👈 هذا السطر يشغل الرف الجديد
}


function updateQty(idx,change){ 
    if(!cart[idx]) return; 
    cart[idx].qty+=change; 
    if(cart[idx].qty<1) cart.splice(idx,1); 
    saveCart(); 
}


function removeItem(idx){ 
    cart.splice(idx,1); 
    saveCart(); 
}


clearCart.onclick = ()=>{
    cart = [];
    saveCart();
}


/* ====== نوع الطلب + تحديد الموقع تلقائياً ====== */

/* مزامنة اختيار التوصيل/الاستلام بين شريط المنيو والسلة، وحفظ الاختيار.
   عند اختيار التوصيل يتحدد الموقع مباشرة تلقائيًا دون ضغط أي زر. */
const ORDER_TYPE_KEY = 'deerty_order_type';

function syncOrderTypeUI() {
    const selected = document.querySelector('input[name="deliveryType"]:checked')?.value;
    document.querySelectorAll('#orderTypeToggle button[data-order-type]').forEach(btn => {
        const isActive = btn.dataset.orderType === selected;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
}

function setOrderType(type, { save = true, autoLocate = true } = {}) {
    const radio = document.querySelector(`input[name="deliveryType"][value="${type}"]`);
    if (!radio) return;
    radio.checked = true;
    if (save) {
        try { localStorage.setItem(ORDER_TYPE_KEY, type); } catch (e) {}
    }
    const deliveryDetails = document.getElementById('deliveryDetails');
    if (deliveryDetails) {
        deliveryDetails.style.display = type === 'delivery' ? 'block' : 'none';
    }
    if (type === 'pickup') {
        userLocation = null;
        if (locationStatus) locationStatus.innerText = '';
    }
    if (type === 'delivery' && autoLocate) {
        // تحديد الموقع مباشرة عند اختيار التوصيل، بدون زر
        setTimeout(() => { getMyLocation(); }, 100);
    }
    syncOrderTypeUI();
    renderCart(); // تحديث رسوم التوصيل والإجمالي فورًا
}

document.querySelectorAll('#orderTypeToggle button[data-order-type]').forEach(btn => {
    btn.addEventListener('click', () => setOrderType(btn.dataset.orderType));
});

document.querySelectorAll('input[name="deliveryType"]').forEach(radio => {
    radio.addEventListener('change', function () {
        setOrderType(this.value);
    });
});

// استرجاع اختيار العميل السابق دون طلب موقع أو أي بيانات
try {
    const savedOrderType = localStorage.getItem(ORDER_TYPE_KEY);
    if (savedOrderType === 'delivery' || savedOrderType === 'pickup') {
        setOrderType(savedOrderType, { save: false, autoLocate: false });
    } else {
        syncOrderTypeUI();
    }
} catch (e) {
    syncOrderTypeUI();
}





/* =========================================
   إدارة زر الرجوع للسلة والإضافات - نسخة مصححة
========================================= */

let cartHistoryOpen = false;
let optionHistoryOpen = false;
let ignoreNextPopstate = false;

// إغلاق السلة
const closeCart = (fromBackButton = false) => {

    if (!cartDrawer.classList.contains('open')) return;

    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('show');

    cartDrawer.setAttribute('aria-hidden', 'true');
    cartBtn.style.display = 'block';
    document.getElementById('bottomBar').style.display = 'flex';

    if (fromBackButton) {
        cartHistoryOpen = false;
        return;
    }

    if (cartHistoryOpen) {
        cartHistoryOpen = false;
        history.back();
    }
};

// فتح السلة
let cartStep = 1;
function showCartStep(step) {
    cartStep = step;
    const step1 = document.getElementById('cartStep1');
    const step2 = document.getElementById('cartStep2');
    const actions1 = document.getElementById('step1Actions');
    const actions2 = document.getElementById('step2Actions');
    const stepsLabel = document.getElementById('checkoutSteps');
    if (step1) step1.style.display = step === 1 ? 'block' : 'none';
    if (step2) step2.style.display = step === 2 ? 'block' : 'none';
    if (actions1) actions1.style.display = step === 1 ? 'flex' : 'none';
    if (actions2) actions2.style.display = step === 2 ? 'flex' : 'none';
    if (stepsLabel) stepsLabel.textContent = step === 1
        ? t('step1') : t('step2');
    clearCheckoutError();
    document.querySelector('.cart-scroll')?.scrollTo?.({ top: 0 });
}
document.getElementById('toStep2Btn')?.addEventListener('click', () => {
    if (cart.length === 0) { showCheckoutError(t('errEmpty')); return; }
    showCartStep(2);
});
document.getElementById('backStep1Btn')?.addEventListener('click', () => showCartStep(1));

cartBtn.addEventListener('click', () => {
    showCartStep(1);

    if (!cartHistoryOpen) {
        history.pushState(
            { ...(history.state || {}), deertyCartOpen: true },
            '',
            location.href
        );

        cartHistoryOpen = true;
    }

    cartDrawer.classList.add('open');
    cartOverlay.classList.add('show');
    cartDrawer.setAttribute('aria-hidden', 'false');

    renderCart();
    cartBtn.style.display = 'none';
    document.getElementById('bottomBar').style.display = 'none';
});

cartOverlay.addEventListener('click', () => closeCart());
closeCartBtn.addEventListener('click', () => closeCart());


// مراقبة نافذة الإضافات
const optionObserver = new MutationObserver(() => {

    const isOpen = optionModal.style.display === 'flex';

    if (isOpen && !optionHistoryOpen) {

        history.pushState(
            { ...(history.state || {}), deertyOptionsOpen: true },
            '',
            location.href
        );

        optionHistoryOpen = true;
    }

    if (!isOpen && optionHistoryOpen) {

        optionHistoryOpen = false;

        // تجاهل الرجوع الناتج عن إغلاق نافذة الإضافات
        ignoreNextPopstate = true;
        history.back();
    }
});

optionObserver.observe(optionModal, {
    attributes: true,
    attributeFilter: ['style']
});


// زر الرجوع في الهاتف
window.addEventListener('popstate', () => {

    // تجاهل الرجوع الخاص بإغلاق نافذة الإضافات
    if (ignoreNextPopstate) {
        ignoreNextPopstate = false;
        return;
    }

    // أولاً: إغلاق نافذة الإضافات
    if (optionHistoryOpen &&
        optionModal.style.display === 'flex') {

        optionHistoryOpen = false;
        optionModal.style.display = 'none';
        return;
    }

    // ثانياً: إغلاق السلة
    if (cartHistoryOpen &&
        cartDrawer.classList.contains('open')) {

        closeCart(true);
        return;
    }

});


/* ====== معلومات العميل: حفظ وتعبئة تلقائية ====== */
const customerNameInput = document.getElementById('customerName');
const customerPhoneInput = document.getElementById('customerPhone');
try {
    if (customerNameInput) customerNameInput.value = localStorage.getItem('deerty_customer_name') || '';
    if (customerPhoneInput) customerPhoneInput.value = localStorage.getItem('deerty_customer_phone') || '';
} catch (e) {}
customerNameInput?.addEventListener('input', () => {
    try { localStorage.setItem('deerty_customer_name', customerNameInput.value.trim()); } catch (e) {}
});
customerPhoneInput?.addEventListener('input', () => {
    try { localStorage.setItem('deerty_customer_phone', customerPhoneInput.value.trim()); } catch (e) {}
});


function showCheckoutError(message, focusEl) {
    const box = document.getElementById('checkoutError');
    if (box) { box.textContent = message; box.classList.add('show'); }
    else alert(message);
    if (focusEl) { focusEl.focus(); focusEl.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
}
function clearCheckoutError() {
    const box = document.getElementById('checkoutError');
    if (box) { box.textContent = ''; box.classList.remove('show'); }
}

function normalizeSaudiPhone(raw) {
    let digits = String(raw || '')
        .replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
        .replace(/[^0-9]/g, '');
    if (digits.startsWith('966')) digits = '0' + digits.slice(3);
    return digits;
}

/* =========================================================
   📲 إرسال الطلب إلى واتساب - التنسيق النهائي
   ========================================================= */

sendWhatsapp.addEventListener('click', () => {

    if (cart.length === 0) {
        showCheckoutError(t('errEmpty'));
        return;
    }
    // إجبار العميل على اختيار نوع الطلب
    const selectedDeliveryType = document.querySelector(
        'input[name="deliveryType"]:checked'
    );

    if (!selectedDeliveryType) {
        showCheckoutError(t('errType'));
        return;
    }
    // معلومات العميل اختيارية، لكن إن كُتب الجوال لازم يكون صحيحًا
    const customerName = customerNameInput?.value.trim() || '';
    const customerPhone = normalizeSaudiPhone(customerPhoneInput?.value);
    if (customerPhone && !/^05[0-9]{8}$/.test(customerPhone)) {
        showCheckoutError(t('errPhone'), customerPhoneInput);
        return;
    }
    clearCheckoutError();
    // العنوان اليدوي
    const manualAddress =
        document.getElementById('manualAddress')?.value.trim() || '';

    // التوصيل يحتاج موقع GPS أو عنوانًا يدويًا حتى لا يضيع الطلب
    if (selectedDeliveryType.value === 'delivery' && !userLocation && !manualAddress) {
        if (locationRequestRunning) {
            showCheckoutError(t('locWait'));
        } else {
            showCheckoutError(t('locMissing'),
                document.getElementById('manualAddress'));
            getMyLocation();
        }
        return;
    }

    // بيانات الفرع
    const branchDeliveryFee = currentBranch.deliveryFee || 0;
    const whatsappNumber = currentBranch.whatsapp;

    // نوع الطلب
    const deliveryType =
        document.querySelector(
            'input[name="deliveryType"]:checked'
        )?.value;

    // =====================================================
    // 🍽️ بداية رسالة الواتساب
    // =====================================================

    const lines = [];

    lines.push('🍽️ طلب جديد — سحايب ديرتي');
    lines.push('');
    lines.push(`📍 الفرع: ${currentBranch.name}`);
    if (customerName) lines.push(`👤 العميل: ${customerName}`);
    if (customerPhone) lines.push(`📱 الجوال: ${customerPhone}`);
    lines.push('');
    lines.push('━━━━━━━━━━━━');

    let subtotal = 0;

    // =====================================================
    // 🛒 المنتجات
    // =====================================================

    cart.forEach((it, index) => {

        let optionsTotal = 0;

        // خيارات متعددة
        if (
            it.selectedOptions &&
            it.selectedOptions.length > 0
        ) {
            optionsTotal += it.selectedOptions.reduce(
                (sum, opt) => sum + (Number(opt.price) || 0),
                0
            );
        }

        // خيار واحد
        if (it.selectedOption) {
            optionsTotal += Number(it.selectedOption.price) || 0;
        }

        // السعر النهائي للقطعة
        const price =
            (Number(it.basePrice) || 0) + optionsTotal;

        // إجمالي هذا المنتج
        const itemTotal = price * it.qty;

        // رقم المنتج + الاسم + الكمية
        lines.push(
            `${index + 1}️⃣ ${it.name} × ${it.qty}`
        );

        // =================================================
        // 🍚 الخيار
        // =================================================

        if (
            it.selectedOptions &&
            it.selectedOptions.length > 0
        ) {

            const optionNames = it.selectedOptions
                .map(opt => opt.name)
                .filter(name => name && name.trim() !== '')
                .join(' + ');

            if (optionNames) {
                lines.push(`🍚 ${optionNames}`);
            }

        } else if (
            it.selectedOption &&
            it.selectedOption.name &&
            it.selectedOption.name.trim() !== ''
        ) {

            lines.push(
                `🍚 ${it.selectedOption.name}`
            );
        }

        // =================================================
        // 📝 ملاحظة المنتج
        // =================================================

        if (it.note) {
            lines.push(`📝 ${it.note}`);
        }

        // =================================================
        // 💰 سعر المنتج
        // =================================================

        lines.push(`💰 ${itemTotal} ريال`);

        // فراغ بين المنتجات
        lines.push('');

        subtotal += itemTotal;
    });

    // =====================================================
    // 💵 الإجماليات
    // =====================================================

    lines.push('━━━━━━━━━━━━');

    lines.push(
        `1. إجمالي المنتجات: ${subtotal} ريال`
    );

    // =====================================================
    // 🚗 التوصيل
    // =====================================================

    if (deliveryType === 'delivery') {

        lines.push(
            `2. نوع الطلب: توصيل (فرع ${currentBranch.name})`
        );

        lines.push(
            `3. رسوم التوصيل: ${branchDeliveryFee} ريال`
        );

        subtotal += branchDeliveryFee;

        // =================================================
        // 📍 الموقع الحقيقي GPS
        // =================================================

        if (userLocation) {

            lines.push(
                '4. إحداثيات موقع التوصيل:'
            );

            lines.push(
                `📍 خط العرض: ${userLocation.lat}`
            );

            lines.push(
                `📍 خط الطول: ${userLocation.lng}`
            );

            lines.push(
                `🗺️ https://www.google.com/maps?q=${userLocation.lat},${userLocation.lng}`
            );

        } else {

            lines.push(
                '4. الموقع: لم يتم تحديد الموقع.'
            );
        }

        // =================================================
        // 🏠 العنوان اليدوي
        // =================================================

        if (manualAddress) {

            lines.push(
                `5. العنوان / ملاحظات التوصيل: ${manualAddress}`
            );
        }

    } else {

        // =================================================
        // 🏪 الاستلام من الفرع
        // =================================================

        lines.push(
            `2. نوع الطلب: استلام من الفرع (فرع ${currentBranch.name})`
        );
    }

    // =====================================================
    // 🧾 الإجمالي النهائي
    // =====================================================

    lines.push('---');

    lines.push(
        `الإجمالي النهائي: ${subtotal} ريال`
    );

    // =====================================================
    // 📲 فتح واتساب
    // =====================================================

    const whatsappUrl =
        `https://wa.me/${whatsappNumber}?text=` +
        encodeURIComponent(lines.join('\n'));

    window.open(whatsappUrl, '_blank');

    // تفريغ السلة
    cart = [];
    saveCart();
    closeCart();
});
// =========================================================
// 📍 تحديد الموقع الحقيقي GPS - النسخة النهائية
// لا يوجد IP ولا تخمين للموقع
// =========================================================

let locationRequestRunning = false;
let locationRetryTimer = null;


// ---------------------------------------------------------
// ✅ نجاح تحديد الموقع
// ---------------------------------------------------------

function locationSuccess(position) {

    if (!position || !position.coords) {
        locationError({
            code: 2,
            message: 'بيانات الموقع غير صالحة'
        });
        return;
    }

    const latitude = Number(position.coords.latitude);
    const longitude = Number(position.coords.longitude);
    const accuracy = Number(position.coords.accuracy);

    if (
        !Number.isFinite(latitude) ||
        !Number.isFinite(longitude) ||
        !Number.isFinite(accuracy)
    ) {
        locationError({
            code: 2,
            message: 'الإحداثيات غير صالحة'
        });
        return;
    }

    // حفظ الموقع الحقيقي فقط
    userLocation = {
        lat: latitude,
        lng: longitude,
        accuracy: accuracy
    };

    locationRequestRunning = false;

    if (locationRetryTimer) {
        clearTimeout(locationRetryTimer);
        locationRetryTimer = null;
    }

    const mapLink =
        `https://www.google.com/maps?q=${latitude},${longitude}`;

    if (locationStatus) {

        locationStatus.innerHTML = `
            <div style="line-height:1.8">
                ${t('locOk')}
                <br>
                ${t('locAcc')(Math.round(accuracy))}
                <br>
                <a
                    href="${mapLink}"
                    target="_blank"
                    rel="noopener"
                    style="
                        color:var(--gold);
                        text-decoration:underline;
                        font-weight:700;
                    "
                >
                    ${t('locMap')}
                </a>
            </div>
        `;

        locationStatus.style.color = '#4CAF50';
    }

    if (getLocationBtn) {
        getLocationBtn.disabled = false;
        getLocationBtn.innerText = t('updateLoc');
    }

    console.log(
        'GPS:',
        latitude,
        longitude,
        'Accuracy:',
        accuracy
    );
}


// ---------------------------------------------------------
// ❌ خطأ تحديد الموقع
// ---------------------------------------------------------

function locationError(error) {

    locationRequestRunning = false;

    if (locationRetryTimer) {
        clearTimeout(locationRetryTimer);
        locationRetryTimer = null;
    }

    let message = t('locFail');

    if (error) {

        switch (error.code) {

            case 1:
                message =
                    t('locDenied');
                break;

            case 2:
                message =
                    t('locNoGps');
                break;

            case 3:
                message =
                    t('locTimeout');
                break;
        }
    }

    userLocation = null;

    if (locationStatus) {
        locationStatus.innerText = message;
        locationStatus.style.color = 'var(--red)';
    }

    if (getLocationBtn) {
        getLocationBtn.disabled = false;
        getLocationBtn.innerText = t('locRetry');
    }

    console.error('GPS Error:', error);
}


// ---------------------------------------------------------
// 📍 طلب الموقع الحقيقي
// ---------------------------------------------------------

function getMyLocation() {

    if (locationRequestRunning) {
        return;
    }

    if (!navigator.geolocation) {

        if (locationStatus) {
            locationStatus.innerText =
                t('locUnsupported');
            locationStatus.style.color = 'var(--red)';
        }

        return;
    }

    if (
        location.protocol !== 'https:' &&
        location.hostname !== 'localhost' &&
        location.hostname !== '127.0.0.1'
    ) {

        if (locationStatus) {
            locationStatus.innerHTML = t('locHttps');

            locationStatus.style.color = 'var(--red)';
        }

        return;
    }

    locationRequestRunning = true;

    userLocation = null;

    if (locationStatus) {
        locationStatus.innerHTML =
            t('locFinding');

        locationStatus.style.color = '#c39e6a';
    }

    if (getLocationBtn) {
        getLocationBtn.disabled = true;
        getLocationBtn.innerText =
            t('locFindingShort');
    }

    navigator.geolocation.getCurrentPosition(

        function(position) {

            const accuracy =
                Number(position.coords.accuracy);

            if (accuracy <= 100) {
                locationSuccess(position);
                return;
            }

            if (locationStatus) {
                locationStatus.innerHTML = t('locImproving')(Math.round(accuracy));

                locationStatus.style.color = '#c39e6a';
            }

            locationRetryTimer = setTimeout(() => {

                navigator.geolocation.getCurrentPosition(
                    locationSuccess,
                    locationError,
                    {
                        enableHighAccuracy: true,
                        timeout: 20000,
                        maximumAge: 0
                    }
                );

            }, 1000);
        },

        function(error) {

            console.error(
                'GPS First Attempt Error:',
                error
            );

            if (
                error.code === 2 ||
                error.code === 3
            ) {

                if (locationStatus) {
                    locationStatus.innerHTML =
                        t('locRetry2');

                    locationStatus.style.color =
                        '#c39e6a';
                }

                locationRetryTimer = setTimeout(() => {

                    navigator.geolocation.getCurrentPosition(
                        locationSuccess,
                        locationError,
                        {
                            enableHighAccuracy: true,
                            timeout: 30000,
                            maximumAge: 0
                        }
                    );

                }, 1000);

            } else {

                locationError(error);
            }
        },

        {
            enableHighAccuracy: true,
            timeout: 30000,
            maximumAge: 0
        }
    );
}


// ---------------------------------------------------------
// 📍 ربط زر الموقع
// ---------------------------------------------------------

if (getLocationBtn) {

    getLocationBtn.addEventListener(
        'click',
        getMyLocation
    );
}
// ------------------------------------------


/* ====== PWA Install Logic / Search Logic / Init ====== */
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installAppBtn.style.display = 'block';
});


installAppBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
        installAppBtn.style.display = 'none';
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        deferredPrompt = null;
    }
});


searchBar.addEventListener('input', (e) => {
    renderMenu(currentSection, e.target.value);
});


// ====== إضافة منطق الـ Sticky Header (التثبيت مع الظل) باستخدام منطقك المفضل ======
const stickyHeaderHeight = 80; 
window.addEventListener('scroll', () => {
    const sectionsTop = sectionsEl.getBoundingClientRect().top; // نستخدم sectionsEl
    
    // إذا كان العنصر في موضع التثبيت (أو تجاوزه)
    if (sectionsTop <= stickyHeaderHeight) {
        sectionsEl.classList.add('sections-sticky');
    } else {
        sectionsEl.classList.remove('sections-sticky');
    }
});


// إغلاق نافذة الخيارات بزر ✕ أو Escape
document.getElementById('modalClose')?.addEventListener('click', () => {
    optionModal.style.display = 'none';
});
document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (optionModal.style.display === 'flex') optionModal.style.display = 'none';
    else if (cartDrawer.classList.contains('open')) closeCart();
});

// حالة الفتح حسب توقيت الرياض (10 صباحًا – 12 منتصف الليل)
function updateOpenStatus() {
    const el = document.getElementById('openStatus');
    if (!el) return;
    try {
        const hour = Number(new Intl.DateTimeFormat('en-GB', {
            timeZone: 'Asia/Riyadh', hour: 'numeric', hour12: false
        }).format(new Date())) % 24;
        el.textContent = (hour >= 10)
            ? t('open') : t('closed');
    } catch (e) {}
}
updateOpenStatus();

// زر تبديل اللغة
document.getElementById('langToggle')?.addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('deerty_lang', lang); } catch (e) {}
    applyLanguage();
});
if (lang === 'en') applyLanguage(); else renderSections();
renderCart();


// تسجيل العامل الخدمي (Service Worker) الخفيف لضمان التحديث الفوري
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // تم التأكد من المسار إلى /Dirty55/
        navigator.serviceWorker.register('service-worker.js') .then(reg => {
            console.log('Service Worker Registered!', reg.scope);
        })
        .catch(err => {
            console.error('Service Worker Registration failed:', err);
        });
    });
}


// 🚀 ------------------------------------------
// ✨ دالة تأثير سقوط الصورة إلى السلة (Fly-to-Cart)
// ------------------------------------------
function flyToCart(imgElement) {
    // 1. استنساخ الصورة
    const flyingImg = imgElement.cloneNode(true);
    flyingImg.className = "flying-img"; // تطبيق الأنماط
    document.body.appendChild(flyingImg);

    // 2. تحديد موقع الصورة الأصلية
    const rect = imgElement.getBoundingClientRect();
    flyingImg.style.top = rect.top + "px";
    flyingImg.style.left = rect.left + "px";

    // 3. تحديد موقع زر السلة
    const cartRect = document.getElementById("cartBtn").getBoundingClientRect();

    // 4. بدء الحركة
    setTimeout(() => {
        // تحريك الصورة إلى زر السلة وتصغيرها
        flyingImg.style.transform = `translate(${cartRect.left - rect.left}px, ${cartRect.top - rect.top}px) scale(0.2)`;
        flyingImg.style.opacity = "0";
    }, 10);

    // 5. إزالة الصورة بعد انتهاء الحركة
    setTimeout(() => {
        flyingImg.remove();
    }, 800);
}
// ✅ ألصق هذا الكود في نهاية ملف Script.js بدلاً من الكود القديم

document.addEventListener("DOMContentLoaded", () => {
    // التحقق هل المتصفح هو سفاري على آيفون/آيباد
    const ua = navigator.userAgent.toLowerCase();
    const isIOS = /iphone|ipad|ipod/.test(ua);
    const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

    // إذا كان آيفون ولم يتم تثبيته بعد
    if (isIOS && !isStandalone) {
        const iosBtn = document.getElementById('iosHelpBtn');
        if (iosBtn) {
            iosBtn.style.display = 'inline-flex'; // إظهار الزر العلوي
            
            // عند الضغط، تظهر القائمة السفلية
            iosBtn.addEventListener('click', () => {
                const banner = document.getElementById('iosInstallBanner');
                if (banner) banner.style.display = 'block';
            });
        }
    }
});

function closeIosBanner() {
    const banner = document.getElementById('iosInstallBanner');
    if (banner) banner.style.display = 'none';
}

/* ================================================= */
/* 🛒 منطق "رف الاقتراحات" الذكي (استراتيجية الكاشير) */
/* ================================================= */

function renderCartSuggestions() {
    const suggestionsContainer = document.getElementById('cartSuggestions');
    suggestionsContainer.innerHTML = '';
    suggestionsContainer.style.display = 'none';

    if (cart.length === 0) return;

    let suggestedCategories = new Set();

    // تحديد الأقسام المقترحة حسب المنتجات الموجودة في السلة
    cart.forEach(cartItem => {
        Object.keys(dynamicSuggestionRules).forEach(ruleKey => {
            if (cartItem.name.includes(ruleKey)) {
                dynamicSuggestionRules[ruleKey].forEach(cat => {
                    suggestedCategories.add(cat);
                });
            }
        });
    });

    if (suggestedCategories.size === 0) return;

    // تجميع المنتجات المتاحة في الفرع الحالي فقط
    let allCandidates = [];

    processedMenuData.forEach(section => {

        if (!suggestedCategories.has(section.section)) return;

        // التأكد من توفر القسم في الفرع
        if (
            section.sectionAvailableIn &&
            !section.sectionAvailableIn.includes(currentBranchId)
        ) return;

        section.items.forEach(item => {

            const alreadyInCart = cart.some(cItem => cItem.id === item.id);

            const available =
                Array.isArray(item.availableIn) &&
                item.availableIn.includes(currentBranchId);

            if (!alreadyInCart && available) {
                allCandidates.push(item);
            }
        });
    });

    if (allCandidates.length === 0) return;

    // خلط المنتجات واختيار خمسة
    allCandidates.sort(() => Math.random() - 0.5);

    const suggestionsToShow = allCandidates.slice(0, 5);

    suggestionsContainer.style.display = 'block';

    suggestionsContainer.innerHTML =
        `<div class="suggestions-title">${t('complete')}</div><div class="suggestions-row"></div>`;
    const suggestionsRow = suggestionsContainer.querySelector('.suggestions-row');

    suggestionsToShow.forEach(item => {

        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-suggestion-item';

        // حساب الخصم الخاص بالفرع
        const branchDiscount = item.branchDiscounts
            ? item.branchDiscounts[currentBranchId]
            : null;

        const hasDiscount =
            branchDiscount !== null &&
            branchDiscount !== undefined &&
            branchDiscount < item.basePrice;

        const basePrice = hasDiscount
            ? branchDiscount
            : (Number(item.basePrice) || 0);

        // حساب أقل سعر فعلي للخيارات
        const options = Array.isArray(item.options) ? item.options : [];

        const optionPrices = options.map(opt =>
            Number(opt.price) || 0
        );

        const minOptionPrice = optionPrices.length
            ? Math.min(...optionPrices)
            : 0;

        const startingPrice = basePrice + minOptionPrice;

        const priceText = startingPrice > 0
            ? (options.length > 1 && basePrice === 0
                ? `${t('from')} ${startingPrice} ${t('currency')}`
                : `${startingPrice} ${t('currency')}`)
            : t('priceAtChoice');

        itemDiv.innerHTML = `
            <img src="${item.img}" onerror="this.src='logo-bg.png'">
            <h4>${itemName(item.name)}</h4>
            <span class="price">${priceText}</span>
            <button type="button">${t('addPlus')}</button>
        `;

        // عند الضغط نفتح نافذة الخيارات بدلاً من الإضافة المباشرة
        itemDiv.querySelector('button').onclick = () => {

            const itemForCart = { ...item };

            // تطبيق خصم الفرع
            if (hasDiscount) {
                itemForCart.basePrice = branchDiscount;
            }

            const img = itemDiv.querySelector('img');

            // هل يحتاج المنتج إلى اختيار؟
            const needsOptions =
                options.length > 1 ||
                (options.length === 1 && options[0].name !== "");

            if (needsOptions) {
                showOptions(itemForCart, false, img);
            } else {
                showOptions(itemForCart, true, img);
            }
        };

        suggestionsRow.appendChild(itemDiv);
    });
}


/* 🔔 نظام الإشعارات الذكي (نسخة موحدة ونظيفة) 🔔 */
/* ================================================= */

async function initSmartPushSystem() {
    const enableBtn = document.getElementById("enableIosPush");
    const helpBtn = document.getElementById("iosHelpBtn");
    
    // فحص المتصفح والنظام
    const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const isStandalone = window.navigator.standalone === true;

    // تهيئة OneSignal والتحقق من حالة الاشتراك
    window.OneSignalDeferred = window.OneSignalDeferred || [];
    window.OneSignalDeferred.push(async function(OneSignal) {
        
        // 1. التحقق: هل المستخدم مشترك حالياً؟
        const isSubscribed = await OneSignal.User.PushSubscription.optedIn;
        
        if (isSubscribed) {
            // إذا كان مشتركاً، نخفي الأزرار تماماً
            if (enableBtn) enableBtn.style.display = "none";
        } else {
            // إذا لم يكن مشتركاً، نظهر الزر المناسب حسب الحالة
            if (isIOS) {
                if (isStandalone && enableBtn) {
                    enableBtn.style.display = "block"; // إظهار زر التفعيل المباشر
                } else if (!isStandalone && helpBtn) {
                    helpBtn.style.display = "inline-flex"; // إظهار زر المساعدة للتثبيت
                }
            }
        }

        // 2. برمجة زر "تفعيل الإشعارات"
        enableBtn?.addEventListener("click", async () => {
            try {
                if (OneSignal.Notifications) {
                    await OneSignal.Notifications.requestPermission();
                    // إخفاء الزر بعد النقر بنجاح
                    enableBtn.style.display = "none"; 
                    alert(t('pushThanks'));
                }
            } catch (e) {
                console.error("خطأ في نظام الإشعارات:", e);
            }
        });
    });
}

// تشغيل النظام فور جاهزية الصفحة
document.addEventListener("DOMContentLoaded", initSmartPushSystem);
/* تأخير نافذة الإشعارات: لا تقابل العميل أول ما يفتح المنيو ولا تغطي التصنيفات.
   تظهر مرة واحدة كل ٧ أيام، بعد دقيقة تصفح أو بعد أول إضافة للسلة. */
let pushPromptScheduled = false;
let pushPromptTimer = null;
function schedulePushPrompt(delayMs) {
    if (pushPromptScheduled && delayMs >= 60000) return;
    if (pushPromptTimer) clearTimeout(pushPromptTimer);
    try {
        const last = Number(localStorage.getItem('deerty_push_prompted_at') || 0);
        if (Date.now() - last < 7 * 24 * 60 * 60 * 1000) return;
    } catch (e) {}
    pushPromptScheduled = true;
    pushPromptTimer = setTimeout(() => {
        if (cartDrawer.classList.contains('open')) { pushPromptScheduled = false; return; }
        window.OneSignalDeferred = window.OneSignalDeferred || [];
        window.OneSignalDeferred.push(async function(OneSignal) {
            try {
                const subscribed = await OneSignal.User.PushSubscription.optedIn;
                if (subscribed) return;
                try { localStorage.setItem('deerty_push_prompted_at', String(Date.now())); } catch (e) {}
                await OneSignal.Slidedown.promptPush();
            } catch (e) { console.error('Push prompt:', e); }
        });
    }, delayMs);
}
schedulePushPrompt(60000);

/* ================================================= */
/* 🌿 نظام تغيير الفرع */
/* ================================================= */

document.addEventListener("DOMContentLoaded", () => {

    const changeBranchBtn = document.getElementById("changeBranchBtn");
    const branchDropdown = document.getElementById("branchDropdown");
    const currentBranchNameEl = document.getElementById("currentBranchName");
    const branchOptions = document.querySelectorAll(".branch-option");

    // عرض اسم الفرع الحالي
    if (currentBranchNameEl) {
        currentBranchNameEl.textContent = currentBranch.name;
    }

    // فتح وإغلاق قائمة الفروع
    if (changeBranchBtn && branchDropdown) {

        changeBranchBtn.addEventListener("click", (e) => {
            e.stopPropagation();

            const isOpen = branchDropdown.classList.contains("show");

            if (isOpen) {
                branchDropdown.classList.remove("show");
            } else {
                branchDropdown.classList.add("show");
            }
        });
    }

    // عند اختيار فرع
    branchOptions.forEach(option => {

        option.addEventListener("click", () => {

            const selectedBranchId = option.dataset.branch;

            // التأكد أن الفرع موجود
            if (!BRANCH_CONFIG[selectedBranchId]) {
                console.error("الفرع غير موجود:", selectedBranchId);
                return;
            }

            // إذا كان نفس الفرع الحالي
            if (selectedBranchId === currentBranchId) {
                branchDropdown?.classList.remove("show");
                return;
            }

            // إنشاء رابط الصفحة الحالي
            const newUrl = new URL(window.location.href);

            // تغيير branch في الرابط
            newUrl.searchParams.set("branch", selectedBranchId);

            // الانتقال للفرع الجديد
            window.location.href = newUrl.toString();
        });

    });

    // إغلاق القائمة عند الضغط خارجها
    document.addEventListener("click", (e) => {

        if (
            branchDropdown &&
            !branchDropdown.contains(e.target) &&
            e.target !== changeBranchBtn
        ) {
            branchDropdown.classList.remove("show");
        }

    });

});

// ===== تثبيت تطبيق ديرتي للأندرويد والآيفون =====

const PLAY_STORE_URL =
    "https://play.google.com/store/apps/details?id=com.deerty.app";

function isAppleDevice() {
    return /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
}

function openIosInstallGuide() {
    const banner = document.getElementById("iosInstallBanner");

    if (banner) {
        banner.style.display = "flex";
    } else {
        alert(t('iosInstall'));
    }
}

// زر التثبيت السفلي
document.getElementById("bottomInstallBtn")?.addEventListener("click", () => {
    if (isAppleDevice()) {
        openIosInstallGuide();
        return;
    }

    // الأندرويد يفتح متجر Google Play مباشرة
    window.location.href = PLAY_STORE_URL;
});

// زر تعليمات الآيفون
document.getElementById("iosHelpBtn")?.addEventListener("click", () => {
    openIosInstallGuide();
});

// إغلاق تعليمات التثبيت
function closeIosBanner() {
    const banner = document.getElementById("iosInstallBanner");
    if (banner) banner.style.display = "none";
}
// ===== زر التواصل مع الفرع الحالي =====
document.getElementById("bottomContactBtn")?.addEventListener("click", () => {
    const branchId = new URLSearchParams(window.location.search).get("branch");
    const branch = BRANCH_CONFIG[branchId];

    if (!branch || !branch.whatsapp) {
        alert(t('noWhatsapp'));
        return;
    }

    window.open(`https://wa.me/${branch.whatsapp}`, "_blank");
});

/* =========================================
   📤 مشاركة تطبيق سحايب ديرتي
   Android + iPhone + Fallback
========================================= */

(function initDeertyShareButton() {

    const bottomBar = document.getElementById("bottomBar");

    if (!bottomBar || document.getElementById("bottomShareBtn")) {
        return;
    }

    // إنشاء زر المشاركة
    const shareBtn = document.createElement("button");

    shareBtn.id = "bottomShareBtn";
    shareBtn.type = "button";
    shareBtn.innerHTML = `
    <span style="display:flex;align-items:center;justify-content:center">
        <svg width="23" height="23" viewBox="0 0 24 24"
             fill="none" stroke="currentColor"
             stroke-width="2" stroke-linecap="round"
             stroke-linejoin="round">
            <circle cx="18" cy="5" r="3"/>
            <circle cx="6" cy="12" r="3"/>
            <circle cx="18" cy="19" r="3"/>
            <path d="M8.7 10.7l6.6-4.4M8.7 13.3l6.6 4.4"/>
        </svg>
    </span>
    <span>${t('share')}</span>
`;

    shareBtn.style.cssText = `
    flex:1;
    min-width:0;
    display:flex;
    flex-direction:column;
    align-items:center;
    justify-content:center;
    gap:7px;
    background:transparent;
    border:0;
    color:#E8C065;
    font-family:inherit;
    font-size:15px;
    font-weight:800;
    white-space:nowrap;
    cursor:pointer;
    padding:6px 2px;
`;

    // إضافة الزر قبل زر تثبيت التطبيق
    const installBtn = document.getElementById("bottomInstallBtn");

    if (installBtn && installBtn.parentElement === bottomBar) {
        bottomBar.insertBefore(shareBtn, installBtn);
    } else {
        bottomBar.appendChild(shareBtn);
    }

    // نسخ الرابط عند عدم دعم المشاركة
    async function copyShareLink(text) {

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(text);
            } else {
                const textarea = document.createElement("textarea");
                textarea.value = text;
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";
                document.body.appendChild(textarea);
                textarea.select();

                const copied = document.execCommand("copy");
                textarea.remove();

                if (!copied) throw new Error("Copy failed");
            }

            alert(t('copied'));

        } catch (error) {
            alert(t('copyFail'));
        }
    }

    // تنفيذ المشاركة
    shareBtn.addEventListener("click", async () => {

        const shareUrl = window.location.href;

        const shareData = {
            title: t('shareTitle'),
            text: t('shareText')(lang === 'en' ? (BRANCH_EN[currentBranchId] || currentBranch.name) : currentBranch.name),
            url: shareUrl
        };

        if (navigator.share) {

            try {
                await navigator.share(shareData);

            } catch (error) {

                // المستخدم أغلق قائمة المشاركة بنفسه
                if (error.name === "AbortError") return;

                console.error("Share Error:", error);
                await copyShareLink(shareUrl);
            }

        } else {

            await copyShareLink(shareUrl);

        }
    });

})();
