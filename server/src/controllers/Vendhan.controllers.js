import express from 'express';
import * as dotenv from 'dotenv';
import https from 'https';

dotenv.config();

const router = express.Router();

const getAzureConfig = () => {
  const endpoint = process.env.AZURE_OPENAI_ENDPOINT;
  const deployment = process.env.AZURE_OPENAI_DEPLOYMENT_NAME;
  const apiKey = process.env.AZURE_OPENAI_API_KEY;
  const apiVersion = process.env.AZURE_OPENAI_VERSION;

  if (!endpoint || !deployment || !apiKey || !apiVersion) {
    throw new Error('Azure OpenAI environment variables are not configured');
  }

  return { endpoint, deployment, apiKey, apiVersion };
};

const postJson = (url, headers, body) => new Promise((resolve, reject) => {
  const request = https.request(url, {
    method: 'POST',
    headers,
  }, (response) => {
    let responseText = '';

    response.setEncoding('utf8');
    response.on('data', (chunk) => {
      responseText += chunk;
    });
    response.on('end', () => {
      try {
        resolve({
          ok: response.statusCode >= 200 && response.statusCode < 300,
          statusCode: response.statusCode,
          body: JSON.parse(responseText),
        });
      } catch (error) {
        reject(new Error(`Azure OpenAI returned invalid JSON: ${error.message}`));
      }
    });
  });

  request.on('error', reject);
  request.write(JSON.stringify(body));
  request.end();
});

const extractSvg = (content) => {
  const withoutCodeFence = content
    .replace(/^```(?:svg|xml)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  const match = withoutCodeFence.match(/<svg\b[\s\S]*<\/svg>/i);

  if (!match) {
    throw new Error('Azure OpenAI did not return valid SVG');
  }

  return match[0];
};

router.route('/').get((req, res) => {
  res.status(200).json({ message: 'Hello from Vendhan!' });
});

router.route('/').post(async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt || typeof prompt !== 'string') {
      return res.status(400).json({ success: false, message: 'A prompt is required' });
    }

    const { endpoint, deployment, apiKey, apiVersion } = getAzureConfig();
    const url = `${endpoint.replace(/\/$/, '')}/openai/deployments/${encodeURIComponent(deployment)}/chat/completions?api-version=${encodeURIComponent(apiVersion)}`;
    const aiResponse = await postJson(url, {
      'api-key': apiKey,
      'Content-Type': 'application/json',
    }, {
      messages: [
        {
          role: 'system',
          content: 'You are an SVG artist. Output only one complete 1024x1024 SVG document. Use vector shapes, gradients, and text when useful. Do not use external resources, scripts, foreignObject, Markdown, or code fences.',
        },
        {
          role: 'user',
          content: `Create SVG artwork for this prompt: ${prompt}`,
        },
      ],
      temperature: 0.2,
      max_tokens: 4000,
    });

    const responseBody = aiResponse.body;

    if (!aiResponse.ok) {
      const message = responseBody?.error?.message || 'Azure OpenAI request failed';
      return res.status(502).json({ success: false, message });
    }

    const content = responseBody?.choices?.[0]?.message?.content;
    if (!content) {
      return res.status(502).json({ success: false, message: 'Azure OpenAI returned no artwork' });
    }

    const svg = extractSvg(content);
    const image = Buffer.from(svg).toString('base64');

    return res.status(200).json({
      photo: image,
      mimeType: 'image/svg+xml',
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: error instanceof Error ? error.message : 'Something went wrong',
    });
  }
});

export default router;