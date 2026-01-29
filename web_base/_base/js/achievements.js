// achievements.js
// This model for tracking achievements is not the only possible one,
// but it should be useful for many situations.
//
// There are two levels of achievements. There are a top level of achievements
// but each achievement can consist of a set of sub-achievements.
// We can use the badges module to determine which badges to display for the current
// set of completed achievements.
// When a set of sub-achievements completed for a given top level achievement, a "medal"
// is displayed for each achievement. When the entire set of sub-achievements is completed,
// the medals are replaced with a trophy.

import $ from "./jquery.module.js";
import SetConfig from "./set_config_class.js";
import * as badges from "./badges.js";

const achievementsKey = "achievementJSON";
const achievementsConfigKey = "achievementsConfigJSON7gen";

let setConfigHandler = new SetConfig();
let config = null;
let achievements = {};
let runAfterInit = null;

function setConfig(config) {
    setConfigHandler.setConfig(config);
}

async function setConfigWithFile(configFilePath) {
    if (configFilePath) {
        let configFile = "../../" + configFilePath;
        let achievementsConfig = await import(configFile);
        await setConfig(achievementsConfig);
    }
}

async function setConfigWithJSON(achievementsConfigJSON) {
    const achievementsConfig = JSON.parse(achievementsConfigJSON);
    await setConfig(achievementsConfig);
}

function addCompletedAchievement({achievement, subAchievement}) {
    let addedNewSubAchievement = false;
    if (!(achievement in achievements)) {
        achievements[achievement] = {};
    }
    let subAchievements = achievements[achievement];
    if (!subAchievements?.[subAchievement]) {
        addedNewSubAchievement = true;
    }
    subAchievements[subAchievement] = true;
    localStorage.setItem(achievementsKey, JSON.stringify(achievements));

    // Update badges
    const goals = config.achievements[achievement];
    const maxGoals = goals.length;
    let badgeCount = 0;
    for (const subGoal of goals) {
        if (subGoal in subAchievements && subAchievements[subGoal]) {
            badgeCount += 1;
        }
    }
    if (badgeCount > 0 && badgeCount < maxGoals) {
        badges.setBadge({activity: achievement, badge: "medal", count: badgeCount});
    }
    else if (badgeCount === maxGoals) {
        // If we added new sub-achievement and badgeCount is now at maxGoals, it means we
        // just completed the top level achievement
        const completedAchievement = addedNewSubAchievement ? "justReachedCompletion" : "alreadyCompleted";
        badges.setBadge({activity: achievement, badge: "trophy", count: 1, completedAchievement});
    }
    // Add a badge for the sub-achievement itself
    badges.setBadge({activity: subAchievement, badge: "medal", count: 1});
}

function clearAchievements() {
    achievements = {};
    localStorage.setItem(achievementsKey, JSON.stringify(achievements));
    badges.clearAllBadges();
}

function runThisAfterInit(fn) {
    runAfterInit = fn;
}

async function init(config) {
    const achievements = config?.achievements;
    if (achievements) {
        const achievementsConfigJSON = localStorage.getItem(achievementsConfigKey);
        if (achievementsConfigJSON) {
            await setConfigWithJSON(achievementsConfigJSON);
        }
        else {
        await setConfigWithFile(achievements?.achievementsConfigFilePath);
    }
    }
    return achievements;
}

$(async () => {
    config = await setConfigHandler.getConfigAsync();
    let achievementJSON = localStorage.getItem(achievementsKey);
    if (achievementJSON == null) {
        clearAchievements();
    }
    else {
        try {
            achievements = JSON.parse(achievementJSON);
        }
        catch(error) {
            console.log(error);
            clearAchievements();
        }
    }
    // Following should be the last thing to run, this a function the user can set that relies on running after
    // that relies on running after initialization has been done.
    runAfterInit?.();
});

export {setConfig, setConfigWithFile, addCompletedAchievement, clearAchievements, init, achievementsKey, achievementsConfigKey, runThisAfterInit};