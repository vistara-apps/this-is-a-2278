import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENROUTER_API_KEY || 'your-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

const stylePrompts = {
  'photorealistic': 'photorealistic, highly detailed, professional photography',
  'digital-art': 'digital art, concept art, trending on artstation',
  'oil-painting': 'oil painting, classical art style, painted texture',
  'anime': 'anime style, manga art, Japanese animation',
  'cyberpunk': 'cyberpunk style, neon lights, futuristic, sci-fi',
  'watercolor': 'watercolor painting, soft brushstrokes, artistic'
};

export async function generateAIArt(prompt, style = 'photorealistic') {
  try {
    // In a real implementation, you would use the OpenAI API
    // For demo purposes, we'll return a placeholder image
    
    const enhancedPrompt = `${prompt}, ${stylePrompts[style] || stylePrompts.photorealistic}`;
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // For demo purposes, return a placeholder image
    // In production, replace with actual API call:
    /*
    const response = await openai.images.generate({
      model: "dall-e-3",
      prompt: enhancedPrompt,
      size: "1024x1024",
      quality: "standard",
      n: 1,
    });
    
    return response.data[0].url;
    */
    
    // Demo placeholder - generates a unique placeholder for each prompt
    const seed = Math.abs(prompt.split('').reduce((a, b) => a + b.charCodeAt(0), 0));
    return `https://picsum.photos/seed/${seed}/512/512`;
    
  } catch (error) {
    console.error('AI Generation Error:', error);
    throw new Error('Failed to generate art. Please try again.');
  }
}