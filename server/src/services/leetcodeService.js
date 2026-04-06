

const axios = require('axios');

const fetchLeetCodeStats = async (username) => {
    const query = {
        query: `
        query getUserProfile($username: String!) {
            matchedUser(username: $username) {
                submitStats {
                    acSubmissionNum {
                        difficulty
                        count
                    }
                }
            }
        }`,
        variables: { username }
    };

    const response = await axios.post(
        'https://leetcode.com/graphql',
        query
    );

    return response.data;
};

module.exports = { fetchLeetCodeStats };