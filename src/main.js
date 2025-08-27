import "./assets/main.css";

import { createApp } from "vue";
import { createPinia } from "pinia";
import { plugin, defaultConfig } from "@formkit/vue";
import { useToast } from "vue-toast-notification";

import App from "./App.vue";
import router from "./router";
import config from "../formkit.config";
import "vue-toast-notification/dist/theme-sugar.css";
import VueSweetalert2 from "vue-sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const $toast = useToast({
  position: "top-right",
  duration: 5000,
});

const app = createApp(App);

app.use(VueSweetalert2);
app.provide("toast", $toast);
app.use(createPinia());
app.use(router);
app.use(plugin, defaultConfig(config));

app.mount("#app");
