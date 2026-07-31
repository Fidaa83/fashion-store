 
        // مصفوفة المنتجات بعد تدقيق وإصلاح جميع الروابط والصور 100%
        const products = [
            // --- قسم الرجالي ---
            { id: 1, name: "جاكيت جينز عصري", category: "men", price: 120, image: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&auto=format&fit=crop" },
            { id: 2, name: "قميص كاجوال كلاسيك", category: "men", price: 60, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop" },
            { id: 3, name: "بنطال جينز أزرق", category: "men", price: 85, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600&auto=format&fit=crop" },
            { id: 4, name: "هودي رمادي كاجوال", category: "men", price: 75, image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&auto=format&fit=crop" },
            { id: 5, name: "بدلة رسمية كلاسيكية", category: "men", price: 290, image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&auto=format&fit=crop" },

            // --- قسم النسائي ---
            { id: 6, name: "فستان صيفي أنيق", category: "women", price: 95, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=600&auto=format&fit=crop" },
            { id: 7, name: "حقيبة يد جلدية فاخرة", category: "women", price: 150, image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop" },
            { id: 8, name: "معطف شتوي طويل", category: "women", price: 210, image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&auto=format&fit=crop" },
            { id: 9, name: "بلوزة نسائية أنيقة", category: "women", price: 70, image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&auto=format&fit=crop" },
            { id: 10, name: "نظارة شمسية عصرية", category: "women", price: 110, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop" },

            // --- قسم الأطفال ---
            { id: 11, name: "طقم أطفال صيفي", category: "kids", price: 45, image: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600&auto=format&fit=crop" },
            { id: 12, name: "سترة أطفال شتوية", category: "kids", price: 55, image: "https://images.unsplash.com/photo-1519457431-44ccd64a579b?w=600&auto=format&fit=crop" },
            { id: 13, name: "فستان أطفال مريح", category: "kids", price: 40, image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600&auto=format&fit=crop" },
            { id: 14, name: "حذاء رياضي للأطفال", category: "kids", price: 50, image: "https://images.unsplash.com/photo-1514989940723-e8e51635b782?w=600&auto=format&fit=crop" },
            { id: 15, name: "قبعة صيفية للأطفال", category: "kids", price: 25, image: "https://images.unsplash.com/photo-1533512930330-4ac257c86793?w=600&auto=format&fit=crop" }
        ];

        let cart = [];

        function displayProducts(items) {
            const container = document.getElementById('product-list');
            container.innerHTML = '';
            items.forEach(product => {
                container.innerHTML += `
                    <div class="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 hover:border-emerald-500/50 transition flex flex-col justify-between">
                        <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600';" class="w-full h-64 object-cover">
                        <div class="p-4 flex flex-col flex-grow justify-between">
                            <div>
                                <h4 class="font-bold text-lg mb-1">${product.name}</h4>
                                <p class="text-emerald-400 font-bold mb-3 text-xl">${product.price} $</p>
                            </div>
                            <button onclick="addToCart(${product.id})" class="w-full bg-slate-700 hover:bg-emerald-500 hover:text-slate-950 font-bold py-2.5 rounded-lg text-sm transition">
                                إضافة للسلة
                            </button>
                        </div>
                    </div>
                `;
            });
        }

        function filterProducts(category) {
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active-btn'));
            document.getElementById(`btn-${category}`).classList.add('active-btn');

            if (category === 'all') {
                displayProducts(products);
            } else {
                displayProducts(products.filter(p => p.category === category));
            }
        }

        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            cart.push(product);
            updateCartUI();
            showToast();
        }

        function removeFromCart(index) {
            cart.splice(index, 1);
            updateCartUI();
        }

        function updateCartUI() {
            document.getElementById('cart-count').innerText = cart.length;
            const container = document.getElementById('cart-items');
            container.innerHTML = '';
            let total = 0;

            if (cart.length === 0) {
                container.innerHTML = `<p class="text-slate-400 text-center py-6">السلة فارغة حالياً</p>`;
            } else {
                cart.forEach((item, index) => {
                    total += item.price;
                    container.innerHTML += `
                        <div class="flex justify-between items-center bg-slate-900 p-3 rounded-lg border border-slate-700">
                            <div>
                                <h5 class="font-bold text-sm">${item.name}</h5>
                                <p class="text-emerald-400 text-xs font-semibold">${item.price} $</p>
                            </div>
                            <button onclick="removeFromCart(${index})" class="text-red-400 hover:text-red-300 text-xs bg-red-500/10 px-2.5 py-1 rounded">حذف</button>
                        </div>
                    `;
                });
            }
            document.getElementById('cart-total').innerText = total + " $";
        }

        function showToast() {
            const toast = document.getElementById('toast');
            toast.classList.remove('hidden');
            setTimeout(() => toast.classList.add('hidden'), 2000);
        }

        function toggleCart() {
            document.getElementById('cart-modal').classList.toggle('hidden');
        }

        function openCheckout() {
            if (cart.length === 0) {
                alert("السلة فارغة، يرجى إضافة منتجات أولاً!");
                return;
            }
            toggleCart();
            document.getElementById('checkout-modal').classList.remove('hidden');
        }

        function closeCheckout() {
            document.getElementById('checkout-modal').classList.add('hidden');
        }

        function submitOrder(e) {
            e.preventDefault();
            alert("تم استلام طلبك بنجاح! شكرًا لتسوقك معنا.");
            cart = [];
            updateCartUI();
            closeCheckout();
        }

        function showFeatureDetails(type) {
            const modal = document.getElementById('feature-modal');
            const title = document.getElementById('feature-title');
            const desc = document.getElementById('feature-description');

            if (type === 'shipping') {
                title.innerText = "🚚 سياسة الشحن والتوصيل";
                desc.innerText = "نوفر خدمة الشحن السريع لجميع المناطق خلال 24 إلى 48 ساعة. الشحن مجاني تماماً لأي طلب تتجاوز قيمته 200 $. للطلبات أقل من ذلك، تضاف رسوم شحن رمزية قدرها 15 $.";
            } else if (type === 'payment') {
                title.innerText = "💳 طرق الدفع المتاحة";
                desc.innerText = "يمكنك اختيار طريقة الدفع الأنسب لك: إما الدفع نقداً عند استلام الطلب وتفحص المنتجات، أو باستخدام بطاقات المدى والبطاقات الائتمانية عبر بوابة دفع آمنة ومشفرة بالكامل.";
            } else if (type === 'return') {
                title.innerText = "🔄 سياسة الاستبدال والإرجاع";
                desc.innerText = "رضاكم هو هدفنا! يمكنك استبدال أو إرجاع أي منتج خلال 14 يوماً من تاريخ الاستلام بشرط أن يكون المنتج بحالته الأصلية وفي غلافه الأصلي مع إبراز فاتورة الشراء.";
            }

            modal.classList.remove('hidden');
        }

        function closeFeatureModal() {
            document.getElementById('feature-modal').classList.add('hidden');
        }

        displayProducts(products);
    