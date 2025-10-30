# Perspective Flip

**Perspective Flip** is a system-agnostic module for [Foundry Virtual Tabletop](https://foundryvtt.com/) that allows the Game Master (GM) to rotate the map view for individual players. This is especially useful for in-person games where players view the map on a shared screen (e.g., a TV or projector) and need a different orientation than the GM.

## 🧠 AI-Assisted Development

This module was created with extensive assistance from **Microsoft Copilot**, an AI companion developed by Microsoft. Copilot helped design the module architecture, write the JavaScript code, structure the settings interface, and troubleshoot compatibility with Foundry VTT version 13. All code and documentation were reviewed and customized by a human developer.

## ✨ Features

- Rotate the canvas view for specific players by 90°, 180°, or 270°
- Configure rotation per user and per scene
- Automatically applies rotation when a scene is loaded
- GM-only settings menu for easy control
- Compatible with Foundry VTT version 13+
- System-agnostic (works with any game system)

## 🔧 Installation

1. Download or clone this repository.
2. Place the module folder in your Foundry VTT `Data/modules/` directory.
3. Restart Foundry and enable **Perspective Flip** in **Manage Modules**.
4. Go to **Configure Settings → Module Settings → Perspective Flip Settings** to configure per-user rotation for the current scene.

## 🖥️ Usage

- As the GM, open **Configure Scene Rotations** from the module settings.
- Enter rotation values (in degrees) for each player (e.g., 90, 180, 270).
- Click **Save** to apply the rotation.
- When players load the scene, their view will be rotated accordingly.

## 🛠️ Compatibility

- Foundry VTT version: 13+
- Systems: All (system-agnostic)
- Users: Rotation applies only to active non-GM users

## 📁 File Structure

