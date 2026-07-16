const cron = require("node-cron");
const KeywordTracking = require("../models/KeywordTracking");
const keywordTracking = require("../services/keywordTrackingService");

function startRankTrackingCron() {

    cron.schedule("0 6 1 * *", async () => {
        console.log("[CRON] Starting monthly rank refresh...");

        try {
            const trackings = await KeywordTracking.find({
                active: true,
                status: { $ne: "checking" }
            })
            .sort({ lastChecked: 1 })
            .limit(5);

            
            for (const tracking of trackings) {
                try {
                    tracking.status = "checking";
                    await tracking.save();

                    await keywordTracking(tracking);

                    console.log(`[CRON] Updated: ${tracking.keyword}`);

                  
                    await new Promise(resolve =>
                        setTimeout(resolve, 10000 + Math.random() * 5000)
                    );

                } catch (err) {
                    console.error(
                        `[CRON] Failed: ${tracking.keyword}`,
                        err.message
                    );
                }
            }

            console.log("[CRON] Monthly refresh completed.");

        } catch (err) {
            console.error("[CRON] Error:", err.message);
        }
    });
}

module.exports = startRankTrackingCron;