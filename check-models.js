require('dotenv').config();

async function listAvailableModels() {
  const apiKey = process.env.GOOGLE_GENAI_API_KEY;
  
  if (!apiKey) {
    console.error('Error: GOOGLE_GENAI_API_KEY not found in .env file');
    return;
  }

  console.log('Checking available models...\n');

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`
    );
    
    const data = await response.json();
    
    if (data.models) {
      console.log('Available models that support generateContent:\n');
      data.models
        .filter(model => model.supportedGenerationMethods?.includes('generateContent'))
        .forEach(model => {
          console.log(`✅ ${model.name.replace('models/', '')}`);
          console.log(`   Display: ${model.displayName}`);
          console.log(`   Description: ${model.description}`);
          console.log('');
        });
    } else {
      console.error('Error:', data);
    }
  } catch (error) {
    console.error('Error fetching models:', error.message);
  }
}

listAvailableModels();
