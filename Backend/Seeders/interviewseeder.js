module.exports = {
    // No need for roles array anymore
    skills: [
      {
        _id: "65a1b2c3d4e5f6a7b8c9d0e1",
        skillName: "JavaScript",
        category: "Programming"
      },
      {
        _id: "65a1b2c3d4e5f6a7b8c9d0e2", 
        skillName: "React",
        category: "Frontend"
      },
      {
        _id: "65a1b2c3d4e5f6a7b8c9d0e3",
        skillName: "Node.js",
        category: "Backend"
      }
    ],
  
    users: [
      {
        _id: "67a6f05a5425f3b2004511e9",
        username: "Deepali",
        password: "$2a$10$MfSWyLYE2z1W.5cmV2P8XOhMj4HqHKfiab7QysMYsBRUb2isiW1Dq",
        email: "deepali.dagale@gmail.com",
        name: "Deepali D",
        gender: "Female",
        college: "IIT Bombay",
        year: "Third",
        branch: "Computer Science",
        profileImage: "",
        isOnline: true,
        peerId: "peer-deepali-123",
        skills: [
          {
            skill: "65a1b2c3d4e5f6a7b8c9d0e1", // JavaScript
            level: "Intermediate",
            progress: 65,
            score: 65
          }
        ],
        isProfileSetup: true
      },
      {
        _id: "67a6f05a5425f3b2004511ea",
        username: "Rahul",
        password: "$2a$10$MfSWyLYE2z1W.5cmV2P8XOhMj4HqHKfiab7QysMYsBRUb2isiW1Dq",
        email: "rahul.sharma@gmail.com",
        name: "Rahul Sharma",
        isOnline: true,
        peerId: "peer-rahul-456",
        skills: [
          {
            skill: "65a1b2c3d4e5f6a7b8c9d0e1", // JavaScript
            level: "Intermediate",
            progress: 68,
            score: 68
          }
        ],
        isProfileSetup: true
      }
    ]
  };
  