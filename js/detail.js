const params = new URLSearchParams(window.location.search);

const productId = params.get("id");

const product = products.find((item) => item.id === productId);

const container = document.getElementById("detailContainer");

if (!product) {
  container.innerHTML = `

    <div class="h-screen flex items-center justify-center text-4xl font-bold">
      Product Not Found
    </div>

  `;
} else {
  container.innerHTML = `

  <section class="bg-white">
  <!-- Banner -->

    <div class="container mx-auto px-6">

      <div class="slide relative">

        <img
          src="${product.banner}"
          class="w-full object-cover"
        />

        <div class="overlay absolute inset-0"></div>

        <div
          class="container absolute left-4 bottom-5 mx-auto px-6 flex items-center"
        >

          <h1
            class="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-4 mr-6"
          >
            ${product.name}
          </h1>

          <p class="text-lg md:text-xl text-white mb-0 max-w-lg">
            Start ${product.price}
          </p>

        </div>

      </div>

    </div>

    <!-- Color -->
    <div class="container mx-auto p-6 bg-light items-center justify-center">
      <div class="mb-12 text-center">

        <h1 class="text-5xl font-black text-dark">
          Color
        </h1>

      </div>

      <div class="grid lg:grid-cols-2 gap-12 items-center">

        <div class="bg-zinc-100 rounded-3xl p-10">

          <img
            id="bikeImage"
            src="${product.colors[0].image}"
            class="w-full object-contain transition-all duration-500"
          />

        </div>

        <div class="flex flex-col gap-6">

          <span
            id="colorName"
            class="bg-red text-white px-4 py-2 rounded-full w-fit"
          >
            ${product.colors[0].name}
          </span>

          <h1 class="text-6xl font-black text-dark">
            ${product.name}
          </h1>

          <p class="text-lg text-zinc-600">
            Choose your favorite color
          </p>

          <div class="flex gap-4 mt-4 flex-wrap">

            ${product.colors
              .map(
                (color) => `

                <button
                  class="${color.buttonClass}"
                  data-image="${color.image}"
                  data-color="${color.name}"
                ></button>

              `,
              )
              .join("")}

          </div>

        </div>

      </div>


    </div>
    <!-- SPEC -->

    <div class="container mx-auto p-6 mt-10">

      <div class="mb-12 text-center">

        <h1 class="text-5xl font-black text-dark">
          Specification
        </h1>

      </div>

      <div
        class="bg-white rounded-3xl shadow-xl overflow-hidden border border-zinc-200"
      >

        ${Object.entries(product.specs)
          .map(
            ([key, value]) => `

            <div
              class="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-8 py-6 border-b border-zinc-200 hover:bg-zinc-50 transition"
            >

              <span class="text-dark font-medium capitalize">
                ${key}
              </span>

              <span class="font-bold text-dark text-right">
                ${value}
              </span>

            </div>

          `,
          )
          .join("")}

      </div>

    </div>

  </section>

  `;

  initColorButtons();
}

function initColorButtons() {
  const colorButtons = document.querySelectorAll("[data-image]");

  const bikeImage = document.getElementById("bikeImage");

  const colorName = document.getElementById("colorName");
  colorButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const image = button.dataset.image;

      const color = button.dataset.color;

      bikeImage.classList.add("opacity-0");

      setTimeout(() => {
        bikeImage.src = image;

        colorName.textContent = color;

        bikeImage.classList.remove("opacity-0");
      }, 200);
    });
  });
}
