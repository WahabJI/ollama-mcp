import { Ollama, type ChatRequest, ChatResponse, GenerateResponse, GenerateRequest } from 'ollama';


async function basic() {
  const ollama = new Ollama()
  const response = await ollama.generate({
  model: 'llama3.2:1b',
  prompt: 'How many r\'s are there in the word strawberry?'
})

console.log(response.response)
}

async function stream() {
  const ollama = new Ollama()
  const stream = await ollama.generate({
    model: 'llama3.2:1b',
    prompt: 'why is the sky blue?',
    stream: true
  })
  for await (const chunk of stream) {
   process.stdout.write(chunk.response)
  }
  console.log()
}

try {
  stream()
}
catch(e) {
  console.error("Model threw an error:", e);
}
