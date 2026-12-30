import webpush from "web-push";

const { VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT, PUSH_SUBSCRIPTION_JSON } = process.env;
if (!VAPID_PUBLIC_KEY || !VAPID_PRIVATE_KEY || !VAPID_SUBJECT || !PUSH_SUBSCRIPTION_JSON) {
  console.error("A GitHub secret is missing.");
  process.exit(1);
}
webpush.setVapidDetails(VAPID_SUBJECT, VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY);
try {
  await webpush.sendNotification(JSON.parse(PUSH_SUBSCRIPTION_JSON), JSON.stringify({ type: "sync_check", ts: Date.now() }), { TTL: 1800 });
  console.log("Sent.");
} catch (e) {
  // Never log the subscription itself: this repository is public.
  console.error("Send failed, status", e.statusCode || "unknown");
  process.exit(1);
}
