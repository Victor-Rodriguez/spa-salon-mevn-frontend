import { generateClasses } from "@formkit/themes";

const config = {
  config: {
    classes: generateClasses({
      // Aquí puedes personalizar las clases generadas por FormKit
      global: {
        wrapper: "space-y-2 mb-3",
        message:
          "flex items-center gap-2 text-red-600 text-left text-sm font-semibold my-2 px-4 py-2 border-l-4 border-red-500 bg-red-50 rounded",
        label: "block mb-1 font-bold text-lg text-white",
        input:
          "w-full p-3 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400",
      },
      submit: {
        input:
          "$reset bg-blue-500 hover:bg-blue-600 rounded-lg text-white font-bold w-full p-3 mt-10",
      },
    }),
  },
};

export default config;
