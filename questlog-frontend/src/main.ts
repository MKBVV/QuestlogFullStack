import { createApp } from "vue";
import axios from "axios";
import Toast from "vue-toastification";
import "vue-toastification/dist/index.css";
import App from "./App.vue";
import router from "@/router";
import "./style.css";

// Ensure cookies (session) are sent with API calls
axios.defaults.withCredentials = true;

const app = createApp(App);

app.use(router);
app.use(Toast, {
  hideProgressBar: true,
});
app.mount("#app");
