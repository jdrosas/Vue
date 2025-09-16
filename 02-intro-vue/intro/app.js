const { createApp, ref } = Vue;

const app = createApp({
  // template: `
  //   <h1>{{ message }}</h1>
  //   <p>- {{ author }}</p>
  // `,

  setup() {
    const message = ref("I'm Batman"); // Esto crea un variable reactiva
    const author = ref("Batman");

    const changeQuote = () => {
      message.value = "Hola, soy Goku";
      author.value = "Goku";
    };

    // setTimeout(() => {
    //   message.value = "Hola, soy Goku";
    //   author.value = "Goku";
    // }, 5000);

    return { message, author, changeQuote };
  },
});

app.mount("#myApp");
