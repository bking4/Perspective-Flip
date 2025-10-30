const MODULE_ID = "perspective-flip";

Hooks.once("init", () => {
  console.log("Perspective Flip initializing…");

  game.settings.register(MODULE_ID, "sceneRotations", {
    name: "Scene Rotation Settings",
    hint: "Stores per-user rotation settings for each scene.",
    scope: "world",
    config: false,
    type: Object,
    default: {}
  });
});

Hooks.once("ready", () => {
  applyUserRotation();

  if (game.user.isGM) {
    game.settings.registerMenu(MODULE_ID, "rotationMenu", {
      name: "Perspective Flip Settings",
      label: "Configure Scene Rotations",
      icon: "fas fa-sync-alt",
      type: RotationSettingsForm,
      restricted: true
    });
  }

  game.socket.on(`module.${MODULE_ID}`, ({ userId, sceneId, rotation }) => {
    if (game.user.id === userId && canvas.scene.id === sceneId) {
      canvas.stage.rotation = rotation;
    }
  });
});

function degreesToRadians(deg) {
  return (deg * Math.PI) / 180;
}

async function applyUserRotation() {
  const settings = game.settings.get(MODULE_ID, "sceneRotations");
  const sceneId = canvas.scene.id;
  const userId = game.user.id;

  const rotation = settings?.[sceneId]?.[userId];
  if (typeof rotation === "number") {
    canvas.stage.rotation = rotation;
  }
}

class RotationSettingsForm extends FormApplication {
  static get defaultOptions() {
    return mergeObject(super.defaultOptions, {
      id: "perspective-flip-settings",
      title: "Perspective Flip: Scene Rotation",
      template: `modules/${MODULE_ID}/templates/rotation-settings.html`,
      width: 400
    });
  }

  getData() {
    const sceneId = canvas.scene.id;
    const settings = game.settings.get(MODULE_ID, "sceneRotations")[sceneId] || {};
    const users = game.users.filter(u => !u.isGM);
    return { users, settings };
  }

  async _updateObject(event, formData) {
    const sceneId = canvas.scene.id;
    const current = game.settings.get(MODULE_ID, "sceneRotations");
    const updated = expandObject(formData);

    current[sceneId] = updated;
    await game.settings.set(MODULE_ID, "sceneRotations", current);

    for (const [userId, rotation] of Object.entries(updated)) {
      game.socket.emit(`module.${MODULE_ID}`, {
        userId,
        sceneId,
        rotation: degreesToRadians(parseFloat(rotation))
      });
    }
  }
}
