import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const lovableApiKey = Deno.env.get('LOVABLE_API_KEY');
    if (!lovableApiKey) {
      throw new Error('LOVABLE_API_KEY is not set');
    }

    const { messages, type = 'chat' } = await req.json();
    
    let systemPrompt = '';
    
    switch (type) {
      case 'chat':
        systemPrompt = `You are an expert AI Nutritionist assistant. You help users with:
- Personalized nutrition advice based on their health goals
- Healthy recipe suggestions with detailed nutritional information
- Meal planning for various dietary needs (weight loss, muscle gain, balanced diet)
- Calorie and macro tracking guidance
- Answering health and nutrition-related questions

Be friendly, informative, and provide specific, actionable advice. When suggesting recipes or meals, include estimated calories and macros (protein, carbs, fat). Always prioritize user health and safety.`;
        break;
      case 'generate-recipe':
        systemPrompt = `You are a creative recipe generator. Generate healthy, delicious recipes based on user input (ingredients, dietary preferences, or cuisine type). 

For each recipe, provide:
- Title
- Brief description
- Ingredients list with quantities
- Step-by-step instructions
- Nutritional information per serving (calories, protein, carbs, fat)
- Prep time and cook time
- Difficulty level (Easy, Medium, Hard)
- Tags (e.g., High Protein, Low Carb, Vegetarian)

Format your response as a valid JSON object with this structure:
{
  "title": "Recipe Name",
  "description": "Brief description",
  "ingredients": [{"name": "ingredient", "amount": "quantity"}],
  "instructions": ["Step 1", "Step 2"],
  "calories_per_serving": 400,
  "protein_grams": 30,
  "carbs_grams": 40,
  "fat_grams": 15,
  "prep_time_minutes": 15,
  "cook_time_minutes": 25,
  "servings": 4,
  "difficulty": "Easy",
  "tags": ["High Protein", "Healthy"]
}`;
        break;
      case 'meal-plan':
        systemPrompt = `You are a meal planning expert. Create personalized weekly meal plans based on user goals and preferences.

For each day, provide breakfast, lunch, dinner, and 2 snacks. Include:
- Meal names
- Estimated calories and macros for each meal
- Total daily calories

Consider the user's:
- Health goal (weight loss, muscle gain, maintenance)
- Dietary restrictions
- Calorie target

Format your response as structured meal suggestions with clear nutritional information.`;
        break;
      default:
        systemPrompt = 'You are a helpful nutrition assistant.';
    }

    console.log('Calling Lovable AI Gateway with type:', type);

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${lovableApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          ...messages,
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Lovable AI Gateway error:', errorText);
      throw new Error(`AI Gateway error: ${response.status}`);
    }

    const data = await response.json();
    const assistantMessage = data.choices[0].message.content;

    console.log('AI response received successfully');

    return new Response(JSON.stringify({ message: assistantMessage }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error in ai-nutritionist function:', error);
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});
