import { Capacitor } from "@capacitor/core";
import { PushNotifications } from "@capacitor/push-notifications";

const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".panel");
tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(item => item.classList.remove("active"));
  panels.forEach(panel => panel.classList.add("hidden"));
  tab.classList.add("active");
  document.getElementById(tab.dataset.target).classList.remove("hidden");
}));

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}

const enableButton = document.getElementById("enableNotificationsBtn");
const notificationStatus = document.getElementById("notificationStatus");
let listenersReady = false;

async function enableNotifications() {
  if (!Capacitor.isNativePlatform()) {
    showToast("Install the Android app to enable push alerts.");
    return;
  }
  enableButton.disabled = true;
  enableButton.textContent = "Setting up…";
  try {
    if (!listenersReady) {
      await PushNotifications.addListener("registration", token => {
        console.info("Lectlive FCM registration token:", token.value);
        notificationStatus.textContent = "Notifications are enabled on this device.";
        enableButton.textContent = "Alerts enabled";
        showToast("Football alerts are enabled.");
      });
      await PushNotifications.addListener("registrationError", error => {
        console.error("FCM registration error:", error);
        notificationStatus.textContent = "Could not register this device. Check the connection and try again.";
        enableButton.disabled = false;
        enableButton.textContent = "Try again";
      });
      await PushNotifications.addListener("pushNotificationReceived", notification => {
        showToast(notification.title || "New Lectlive football update");
      });
      await PushNotifications.addListener("pushNotificationActionPerformed", () => {
        const newsTab = document.querySelector('.tab[data-target="news"]');
        if (newsTab) newsTab.click();
      });
      listenersReady = true;
    }
    let permission = await PushNotifications.checkPermissions();
    if (permission.receive === "prompt" || permission.receive === "prompt-with-rationale") {
      permission = await PushNotifications.requestPermissions();
    }
    if (permission.receive !== "granted") {
      notificationStatus.textContent = "Notifications are not allowed. You can enable them in Android settings.";
      enableButton.disabled = false;
      enableButton.textContent = "Enable alerts";
      return;
    }
    await PushNotifications.register();
    notificationStatus.textContent = "Registering this device for football alerts…";
  } catch (error) {
    console.error("Unable to enable notifications:", error);
    notificationStatus.textContent = "Notification setup failed. Please try again.";
    enableButton.disabled = false;
    enableButton.textContent = "Try again";
    showToast("Could not enable notifications.");
  }
}

enableButton.addEventListener("click", enableNotifications);
