// دالة عرض محتويات السلة (خليها برة علشان الكل يقدر يستخدمها)
function displayCart() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let cartContainer = $("#cart-items");
    let total = 0;

    cartContainer.html(""); // تفريغ الجدول قبل إعادة تعبئته

    $.each(cart, function (index, item) {
        let row = `
            <tr>
              <td>${item.name}</td>
              <td>${item.price} ج.م</td>
              <td>
                <button class="qty-btn" data-index="${index}" data-change="-1">➖</button>
                ${item.qty}
                <button class="qty-btn" data-index="${index}" data-change="1">➕</button>
              </td>
              <td>${item.price * item.qty} ج.م</td>
              <td><button class="remove-btn" data-index="${index}">❌</button></td>
            </tr>
        `;
        cartContainer.append(row);
        total += item.price * item.qty;
    });

    $("#total").text(total + " ج.م");
}

$(document).ready(function () {
    // عند الضغط على زر "إضافة للسلة"
    $(".add-to-cart").on("click", function () {
        let name = $(this).data("name");
        let price = $(this).data("price");
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        let product = cart.find(p => p.name === name);
        if (product) {
            product.qty++;
        } else {
            cart.push({ name: name, price: price, qty: 1 });
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        alert("✅ تمت الإضافة للسلة");

        if ($("#cart-items").length) {
            displayCart();
        }
    });

    // عند تحميل الصفحة: لو الجدول موجود اعرض البيانات
    if ($("#cart-items").length) {
        displayCart();
    }
});

// عند الضغط على زر تغيير الكمية
$(document).on("click", ".qty-btn", function () {
    let index = $(this).data("index");
    let change = $(this).data("change");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart[index].qty += change;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
});

// عند الحذف 
$(document).on("click", ".remove-btn", function () {
    let index = $(this).data("index");
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
});

// عند إتمام الطلب
$("#checkout-form").on("submit", function (e) {
    e.preventDefault();
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (cart.length === 0) {
        alert("❌ السلة فارغة");
        return;
    }

    let name = $("#cust-name").val();
    let phone = $("#cust-phone").val();
    let address = $("#cust-address").val();

    if (!name || !phone || !address) {
        alert("⚠️ املأ جميع الحقول");
        return;
    }

    let orderDetails = "طلب جديد:\n👤 " + name + "\n📞 " + phone + "\n📍 " + address + "\n\n";
    $.each(cart, function (_, item) {
        orderDetails += `- ${item.name} × ${item.qty} = ${item.price * item.qty} ج.م\n`;
    });

    orderDetails += "\nالإجمالي: " + $("#total").text();

    let whatsappNumber = "01554984852"; // ← غيّر الرقم لرقمك
    let url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(orderDetails);
    window.open(url, "_blank");

    localStorage.removeItem("cart");
    displayCart();
    $("#checkout-form")[0].reset();
    alert("✅ تم إرسال طلبك بنجاح عبر واتساب!");
});
