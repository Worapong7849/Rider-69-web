const productContainer = document.getElementById("productContainer");
products.forEach((product) => {
  const card = document.createElement("div");

  card.className =
    "bg-light rounded-3xl shadow-xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition duration-300";

  card.innerHTML = `

    <div class="bg-white p-6">

      <img
        class="w-full h-[260px] object-contain hover:scale-105 transition duration-300"
        src="${product.image}"
        alt="${product.name}"
      />

    </div>

    <div class="p-8 flex flex-col gap-4">

      <div class="flex items-center justify-between gap-4 flex-wrap">

        <h2 class="text-3xl font-bold text-dark">
          ${product.name}
        </h2>

        <span
          class="bg-red text-white px-4 py-2 rounded-full text-sm font-semibold"
        >
          Premium
        </span>

      </div>

      <h3 class="text-2xl font-bold text-red">
        ${product.price}
      </h3>

      <p class="text-dark leading-relaxed">
        ${product.description}
      </p>

      <div class="flex gap-4 mt-4">

        <a
          href="/page/detail.html?id=${product.id}"
          class="bg-red text-white px-6 py-3 rounded-xl hover:bg-dark-red transition duration-300"
        >
          ดูเพิ่มเติม
        </a>

      </div>

    </div>

  `;

  productContainer.appendChild(card);
});
