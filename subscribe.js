// netlify/functions/subscribe.js
const fetch = require('node-fetch');

exports.handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const { email, quizResult } = JSON.parse(event.body);

    if (!email) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: 'Email is required' }),
      };
    }

    // Get MailerLite API key from environment variables
    const apiKey = process.env.MAILERLITE_API_KEY;
    const groupId = process.env.MAILERLITE_GROUP_ID;

    if (!apiKey || !groupId) {
      console.error('Missing MailerLite environment variables');
      return {
        statusCode: 500,
        body: JSON.stringify({ error: 'Server configuration error' }),
      };
    }

    // Call MailerLite API to add subscriber
    const response = await fetch('https://api.mailerlite.com/v2/subscribers', {
      method: 'POST',
      headers: {
        'X-MailerLite-ApiKey': apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: email,
        fields: {
          quiz_result: quizResult || 'Unknown',
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('MailerLite error:', data);
      return {
        statusCode: response.status,
        body: JSON.stringify({ error: 'Failed to subscribe' }),
      };
    }

    // Add subscriber to the specific group (list)
    if (data.id) {
      const groupResponse = await fetch(
        `https://api.mailerlite.com/v2/groups/${groupId}/subscribers/${data.id}`,
        {
          method: 'POST',
          headers: {
            'X-MailerLite-ApiKey': apiKey,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!groupResponse.ok) {
        console.error('Failed to add to group:', groupResponse.status);
      }
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, message: 'Successfully subscribed' }),
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Internal server error' }),
    };
  }
};
