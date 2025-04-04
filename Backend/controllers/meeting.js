const { AccessToken } = require("livekit-server-sdk");
require("dotenv").config();

const LIVEKIT_API_KEY = process.env.LIVEKIT_API_KEY;
const LIVEKIT_SECRET_KEY = process.env.LIVEKIT_SECRET_KEY;
const LIVEKIT_HOST = process.env.LIVEKIT_HOST;

// Generate a LiveKit token for participants
const getToken = async (req, res) => {
  try {
    const { roomId, participantName } = req.body;

    if (!roomId) {
      return res.status(400).json({ error: "Room ID is required" });
    }

    const token = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_SECRET_KEY, {
      identity: participantName || `user-${Date.now()}`,
    });

    token.addGrant({
      roomJoin: true,
      room: roomId,
      canPublish: true,
      canSubscribe: true,
    });

    const jwtToken = await token.toJwt();

    console.log(jwtToken);

    res.json({ token: jwtToken, roomId: roomId });
  } catch (error) {
    console.error("Error generating LiveKit token:", error);
    res.status(500).json({ error: "Failed to generate token" });
  }
};

// // Create a LiveKit room
// const createMeeting = async (req, res) => {
//   try {
//     const { roomName } = req.body;
//     const roomId = roomName || `room-${Date.now()}`;

//     res.json({ roomId });
//   } catch (error) {
//     console.error("Error creating LiveKit room:", error);
//     res.status(500).json({ error: "Failed to create room" });
//   }
// };

// // Validate if a room exists (LiveKit doesn’t have direct validation, but you can check active rooms)
// const validateMeeting = async (req, res) => {
//   try {
//     const { meetingId } = req.params;

//     // Assume validation is successful (you can enhance this with API checks if needed)
//     res.json({ isValid: true, meetingId });
//   } catch (error) {
//     console.error("Error validating meeting:", error);
//     res.status(500).json({ error: "Failed to validate meeting" });
//   }
// };

module.exports = {
  getToken,
  // createMeeting,
  // validateMeeting,
};
