const Stats = require('../models/Stats');

exports.getLeaderboard = async (req, res) => {
  try {
    let { page = 1, limit = 10, college, location } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const skip = (page - 1) * limit;

    // 🔥 Build dynamic filter (REGEX + SAFE)
    let matchStage = {};

    if (college && college.trim() !== "") {
      matchStage['user.college'] = { $regex: college, $options: "i" };
    }

    if (location && location.trim() !== "") {
      matchStage['user.location'] = { $regex: location, $options: "i" };
    }

    // 🔥 AGGREGATION PIPELINE (BEST PRACTICE)
    const data = await Stats.aggregate([
      {
        $lookup: {
          from: "users", // collection name in MongoDB
          localField: "userId",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },

      // Apply filters
      { $match: matchStage },

      // Sort by score
      { $sort: { rankingScore: -1 } },

      // Pagination
      { $skip: skip },
      { $limit: limit },

      // Shape response
      {
        $project: {
          _id: 0,
          username: "$user.username",
          college: "$user.college",
          location: "$user.location",
          score: "$rankingScore"
        }
      }
    ]);

    // 🔥 Count total users (for pagination)
    const totalUsers = await Stats.aggregate([
      {
        $lookup: {
          from: "users",
          localField: "userId",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      { $match: matchStage },
      { $count: "total" }
    ]);

    const total = totalUsers[0]?.total || 0;

    // Add rank manually
    const result = data.map((item, index) => ({
      rank: skip + index + 1,
      ...item
    }));

    res.json({
      totalUsers: total,
      page,
      totalPages: Math.ceil(total / limit),
      data: result
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};