import {
  Rocket,
  Monitor,
  Target,
  Star,
  Globe,
  BarChart3,
  Sparkles,
  Bot,
  Wrench,
  MessageSquare,
  CheckCircle2,
  XCircle,
  Calculator,
  Handshake,
  Lightbulb,
} from 'lucide-react';

export const slides = [
        // Slide 1: Title
        {
            title: "Traditional AI, GenAI, and Agents",
            subtitle: "When to Use Which (and Why)",
            type: "title",
            content: (
                <div className="flex flex-col items-center justify-center h-full text-center px-8">
                    <h1 className="text-6xl font-bold text-slate-800 mb-6">
                        Traditional AI, GenAI, and Agents
                    </h1>
                    <h2 className="text-3xl text-slate-600 mb-12">
                        When to Use Which (and Why)
                    </h2>
                    <div className="text-xl text-slate-500 space-y-2">
                        <p>Understanding the AI Landscape</p>
                        <p className="text-lg">A Guide for Everyone</p>
                    </div>
                </div>
            )
        },

        // Slide 2: The Problem
        {
            title: "The Challenge",
            content: (
                <div className="p-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-8">Why This Matters</h2>
                    <div className="grid grid-cols-2 gap-8">
                        <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                            <h3 className="text-2xl font-semibold text-red-800 mb-4">The Misconception</h3>
                            <p className="text-lg text-slate-700 mb-4">"AI is just one thing"</p>
                            <ul className="space-y-2 text-slate-600">
                                <li>• Everyone thinks AI = ChatGPT</li>
                                <li>• Teams request expensive solutions for simple problems</li>
                                <li>• Wrong tool = wasted budget</li>
                            </ul>
                        </div>
                        <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                            <h3 className="text-2xl font-semibold text-green-800 mb-4">The Reality</h3>
                            <p className="text-lg text-slate-700 mb-4">"Three distinct AI types"</p>
                            <ul className="space-y-2 text-slate-600">
                                <li>• Traditional AI: Analyzers</li>
                                <li>• Generative AI: Creators</li>
                                <li>• AI Agents: Autonomous Doers</li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-8 bg-blue-50 p-6 rounded-lg">
                        <p className="text-xl text-slate-700 text-center">
                            <span className="font-semibold">72%</span> of enterprises use AI, but many don't know which type to deploy when
                        </p>
                    </div>
                </div>
            )
        },

        // Slide 3: Evolution Timeline
        {
            title: "The AI Evolution",
            content: (
                <div className="p-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-8">How We Got Here: 70 Years in 5 Minutes</h2>
                    <div className="space-y-4">
                        <div className="flex items-start">
                            <div className="w-32 flex-shrink-0 font-bold text-slate-600">1950s-1990s</div>
                            <div className="flex-1 bg-slate-100 p-4 rounded-lg">
                                <h4 className="font-semibold text-lg mb-2">Rule-Based AI</h4>
                                <p className="text-slate-600">Expert systems, hardcoded rules. Example: Deep Blue chess (1997)</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-32 flex-shrink-0 font-bold text-slate-600">2000s-2010</div>
                            <div className="flex-1 bg-slate-100 p-4 rounded-lg">
                                <h4 className="font-semibold text-lg mb-2">Machine Learning Era</h4>
                                <p className="text-slate-600">AI learns from data. Spam filters, recommendations, facial recognition</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-32 flex-shrink-0 font-bold text-slate-600">2012</div>
                            <div className="flex-1 bg-blue-100 p-4 rounded-lg">
                                <h4 className="font-semibold text-lg mb-2">Deep Learning Breakthrough</h4>
                                <p className="text-slate-600">Neural networks achieve major accuracy leaps</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-32 flex-shrink-0 font-bold text-slate-600">2017</div>
                            <div className="flex-1 bg-blue-100 p-4 rounded-lg">
                                <h4 className="font-semibold text-lg mb-2">Transformer Architecture</h4>
                                <p className="text-slate-600">Foundation for modern LLMs, context understanding</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-32 flex-shrink-0 font-bold text-orange-600">Nov 2022</div>
                            <div className="flex-1 bg-orange-100 p-4 rounded-lg border-2 border-orange-400">
                                <h4 className="font-semibold text-lg mb-2 flex items-center gap-2">
                                    <Rocket className="w-5 h-5 text-orange-600" aria-hidden />
                                    The ChatGPT Moment
                                </h4>
                                <p className="text-slate-700 font-medium">100M users in 2 months. AI becomes accessible to everyone.</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-32 flex-shrink-0 font-bold text-slate-600">2023-2024</div>
                            <div className="flex-1 bg-green-100 p-4 rounded-lg">
                                <h4 className="font-semibold text-lg mb-2">GenAI Explosion</h4>
                                <p className="text-slate-600">GPT-4, Claude, Gemini. Enterprise adoption: 50% → 72%</p>
                            </div>
                        </div>
                        <div className="flex items-start">
                            <div className="w-32 flex-shrink-0 font-bold text-purple-600">2024-2025</div>
                            <div className="flex-1 bg-purple-100 p-4 rounded-lg border-2 border-purple-400">
                                <h4 className="font-semibold text-lg mb-2">The Agent Era</h4>
                                <p className="text-slate-700 font-medium">58% of companies testing autonomous AI agents</p>
                            </div>
                        </div>
                    </div>
                </div>
            )
        },

        // Slide 4: Why the Boom
        {
            title: "The ChatGPT Moment",
            content: (
                <div className="p-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-8">Why Did AI Suddenly Explode?</h2>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                            <Monitor className="w-8 h-8 mb-3 text-slate-700" aria-hidden />
                            <h3 className="text-xl font-semibold mb-3">Interface Revolution</h3>
                            <p className="text-slate-700 mb-2"><strong>Before:</strong> Needed technical skills</p>
                            <p className="text-slate-700"><strong>After:</strong> Natural conversation with anyone</p>
                        </div>
                        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                            <Target className="w-8 h-8 mb-3 text-slate-700" aria-hidden />
                            <h3 className="text-xl font-semibold mb-3">General Purpose Capability</h3>
                            <p className="text-slate-700 mb-2"><strong>Before (Traditional AI):</strong> One model = one narrow task</p>
                            <p className="text-slate-700"><strong>After (GenAI):</strong> One model handles many diverse tasks</p>
                        </div>
                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                            <Star className="w-8 h-8 mb-3 text-slate-700" aria-hidden />
                            <h3 className="text-xl font-semibold mb-3">Quality Threshold</h3>
                            <p className="text-slate-700 mb-2"><strong>Before:</strong> Research quality</p>
                            <p className="text-slate-700"><strong>After:</strong> Production ready for real work</p>
                        </div>
                        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
                            <Globe className="w-8 h-8 mb-3 text-slate-700" aria-hidden />
                            <h3 className="text-xl font-semibold mb-3">Accessibility</h3>
                            <p className="text-slate-700 mb-2"><strong>Before:</strong> Expensive, complex setup</p>
                            <p className="text-slate-700"><strong>After:</strong> Free/cheap, no installation</p>
                        </div>
                    </div>
                    <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-400 p-4">
                        <p className="text-slate-700"><strong>Key Difference:</strong> Traditional AI = specialist (one task). GenAI = generalist (many tasks).</p>
                    </div>
                    <div className="mt-4 bg-slate-800 text-white p-6 rounded-xl text-center">
                        <p className="text-2xl font-semibold">We're in the "iPhone Moment" of AI</p>
                        <p className="text-lg mt-2 text-slate-300">Not because it's new, but because it's finally accessible</p>
                    </div>
                </div>
            )
        },

        // Slide 5: Why Not GenAI for Everything
        {
            title: "Why Not Use GenAI for Everything?",
            content: (
                <div className="p-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-6">If GenAI Can Do Many Things, Why Not Use It for Everything?</h2>

                    <div className="grid grid-cols-2 gap-8 mb-6">
                        <div className="bg-red-50 border-2 border-red-400 p-6 rounded-xl">
                            <h3 className="text-2xl font-semibold text-red-800 mb-4">The Problem: Cost at Scale</h3>

                            <div className="space-y-4">
                                <div className="bg-white p-4 rounded-lg">
                                    <h4 className="font-semibold text-slate-800 mb-2">Example: Lead Scoring (1M leads/day)</h4>
                                    <div className="grid grid-cols-2 gap-4 text-sm">
                                        <div>
                                            <p className="text-blue-700 font-semibold mb-1">Traditional AI:</p>
                                            <p className="text-2xl font-bold text-blue-800">$100</p>
                                            <p className="text-slate-600">$0.0001 per query</p>
                                        </div>
                                        <div>
                                            <p className="text-red-700 font-semibold mb-1">GenAI:</p>
                                            <p className="text-2xl font-bold text-red-800">$10,000+</p>
                                            <p className="text-slate-600">$0.01 per query</p>
                                        </div>
                                    </div>
                                    <p className="mt-3 text-red-700 font-semibold">100-1000x more expensive!</p>
                                </div>

                                <div className="bg-white p-4 rounded-lg">
                                    <h4 className="font-semibold text-slate-800 mb-2">Other Issues:</h4>
                                    <ul className="space-y-1 text-slate-700 text-sm">
                                        <li>• <strong>Slower:</strong> Seconds vs milliseconds</li>
                                        <li>• <strong>Less accurate:</strong> Variable outputs on structured tasks</li>
                                        <li>• <strong>Hallucinations:</strong> Might make up data</li>
                                        <li>• <strong>Not explainable:</strong> Regulatory compliance issues</li>
                                        <li>• <strong>Inconsistent:</strong> Same input can give different results</li>
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="bg-green-50 border-2 border-green-400 p-6 rounded-xl">
                            <h3 className="text-2xl font-semibold text-green-800 mb-4">The Solution: Right Tool for Right Job</h3>

                            <div className="space-y-4">
                                <div className="bg-white p-4 rounded-lg border-l-4 border-blue-500">
                                    <h4 className="font-semibold text-blue-800 mb-2">Use Traditional AI For:</h4>
                                    <ul className="space-y-1 text-slate-700 text-sm">
                                        <li>✓ High-volume, repetitive tasks</li>
                                        <li>✓ Structured data analysis</li>
                                        <li>✓ Pattern recognition</li>
                                        <li>✓ Predictions and classifications</li>
                                        <li>✓ When cost at scale matters</li>
                                    </ul>
                                    <p className="mt-2 text-xs text-slate-600"><strong>Example:</strong> Scoring 1M leads, fraud detection, recommendations</p>
                                </div>

                                <div className="bg-white p-4 rounded-lg border-l-4 border-green-500">
                                    <h4 className="font-semibold text-green-800 mb-2">Use GenAI For:</h4>
                                    <ul className="space-y-1 text-slate-700 text-sm">
                                        <li>✓ Creative content creation</li>
                                        <li>✓ Natural language interaction</li>
                                        <li>✓ Low-volume, high-value tasks</li>
                                        <li>✓ Flexible problem-solving</li>
                                        <li>✓ When cost is worth the capability</li>
                                    </ul>
                                    <p className="mt-2 text-xs text-slate-600"><strong>Example:</strong> Writing 1000 personalized emails, customer service chats</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-800 text-white p-6 rounded-xl">
                        <div className="grid grid-cols-3 gap-6 text-center">
                            <div>
                                <Calculator className="w-8 h-8 mb-2 mx-auto" aria-hidden />
                                <p className="text-lg font-semibold">Traditional AI = Calculator</p>
                                <p className="text-sm text-slate-300 mt-1">Fast, accurate, cheap for specific tasks</p>
                            </div>
                            <div>
                                <Handshake className="w-8 h-8 mb-2 mx-auto" aria-hidden />
                                <p className="text-lg font-semibold">GenAI = Human Assistant</p>
                                <p className="text-sm text-slate-300 mt-1">Flexible, creative, expensive per task</p>
                            </div>
                            <div>
                                <Lightbulb className="w-8 h-8 mb-2 mx-auto" aria-hidden />
                                <p className="text-lg font-semibold">Smart Companies = Both</p>
                                <p className="text-sm text-slate-300 mt-1">Use each where it makes sense</p>
                            </div>
                        </div>
                        <p className="text-center text-xl font-semibold mt-6">Don't use a $50/hour assistant to do 1 million calculations!</p>
                    </div>
                </div>
            )
        },

        // Slide 6: Three Types Overview
        {
            title: "Three Types of AI",
            content: (
                <div className="p-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-10 text-center">Understanding the Three Types</h2>
                    <div className="grid grid-cols-3 gap-6">
                        <div className="bg-blue-50 p-6 rounded-xl border-2 border-blue-300">
                            <div className="mb-4 text-center">
                              <BarChart3 className="inline-block w-10 h-10 text-blue-700" aria-hidden />
                            </div>
                            <h3 className="text-2xl font-bold text-blue-800 mb-4 text-center">Traditional AI</h3>
                            <p className="text-center text-lg text-slate-600 mb-4 font-semibold">The Analyzer</p>
                            <ul className="space-y-2 text-slate-700">
                                <li>• Analyzes data</li>
                                <li>• Predicts outcomes</li>
                                <li>• Classifies information</li>
                                <li>• Pattern recognition</li>
                            </ul>
                            <div className="mt-4 pt-4 border-t border-blue-200">
                                <p className="text-sm text-slate-600"><strong>Example:</strong> Fraud detection, recommendations</p>
                            </div>
                        </div>

                        <div className="bg-green-50 p-6 rounded-xl border-2 border-green-300">
                            <div className="mb-4 text-center">
                              <Sparkles className="inline-block w-10 h-10 text-green-700" aria-hidden />
                            </div>
                            <h3 className="text-2xl font-bold text-green-800 mb-4 text-center">Generative AI</h3>
                            <p className="text-center text-lg text-slate-600 mb-4 font-semibold">The Creator</p>
                            <ul className="space-y-2 text-slate-700">
                                <li>• Creates content</li>
                                <li>• Generates text/images</li>
                                <li>• Natural language</li>
                                <li>• Creative outputs</li>
                            </ul>
                            <div className="mt-4 pt-4 border-t border-green-200">
                                <p className="text-sm text-slate-600"><strong>Example:</strong> ChatGPT, DALL-E</p>
                            </div>
                        </div>

                        <div className="bg-purple-50 p-6 rounded-xl border-2 border-purple-300">
                            <div className="mb-4 text-center">
                              <Bot className="inline-block w-10 h-10 text-purple-700" aria-hidden />
                            </div>
                            <h3 className="text-2xl font-bold text-purple-800 mb-4 text-center">AI Agents</h3>
                            <p className="text-center text-lg text-slate-600 mb-4 font-semibold">The Doer</p>
                            <ul className="space-y-2 text-slate-700">
                                <li>• Takes autonomous action</li>
                                <li>• Multi-step workflows</li>
                                <li>• Decision-making</li>
                                <li>• 24/7 operation</li>
                            </ul>
                            <div className="mt-4 pt-4 border-t border-purple-200">
                                <p className="text-sm text-slate-600"><strong>Example:</strong> Automated customer service</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-8 bg-yellow-50 border-l-4 border-yellow-400 p-6">
                        <p className="text-lg text-slate-700">
                            <strong>Key Insight:</strong> These aren't competing options—most real solutions combine multiple types!
                        </p>
                    </div>
                </div>
            )
        },

        // Slide 7: Traditional AI Deep Dive
        {
            title: "Traditional AI",
            content: (
                <div className="p-12">
                    <div className="flex items-center mb-8">
                        <BarChart3 className="w-12 h-12 mr-4 text-blue-800" aria-hidden />
                        <h2 className="text-4xl font-bold text-blue-800">Traditional AI: The Analyzer</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-2xl font-semibold mb-4 text-slate-800">What It Does</h3>
                            <ul className="space-y-2 text-slate-700 mb-6">
                                <li>• Analyzes patterns in data</li>
                                <li>• Makes predictions</li>
                                <li>• Classifies information</li>
                                <li>• Recognizes patterns</li>
                            </ul>

                            <h3 className="text-2xl font-semibold mb-4 text-slate-800">Real Examples</h3>
                            <div className="space-y-2 bg-blue-50 p-4 rounded-lg">
                                <p className="font-medium">• Lead scoring systems <Star className="inline w-4 h-4 text-amber-500 ml-1" aria-hidden /></p>
                                <p>• Fraud detection in banking</p>
                                <p>• Email spam filters</p>
                                <p>• Netflix recommendations</p>
                                <p>• Credit scoring</p>
                            </div>
                        </div>

                        <div>
                            <div className="bg-green-50 p-6 rounded-lg mb-4 border-l-4 border-green-500">
                                <h3 className="text-xl font-semibold mb-3 text-green-800 flex items-center gap-2">
                                  <CheckCircle2 className="w-5 h-5 text-green-600" aria-hidden />
                                  Strengths
                                </h3>
                                <ul className="space-y-1 text-slate-700">
                                    <li>• High accuracy on defined tasks</li>
                                    <li>• Explainable results</li>
                                    <li>• Lower operational costs</li>
                                    <li>• Consistent outputs</li>
                                    <li>• Proven technology</li>
                                </ul>
                            </div>

                            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                                <h3 className="text-xl font-semibold mb-3 text-red-800 flex items-center gap-2">
                                  <XCircle className="w-5 h-5 text-red-600" aria-hidden />
                                  Limitations
                                </h3>
                                <ul className="space-y-1 text-slate-700">
                                    <li>• Can't create new content</li>
                                    <li>• Rigid - fails on novel scenarios</li>
                                    <li>• Needs lots of labeled data</li>
                                    <li>• One model = one task</li>
                                    <li>• Maintenance intensive</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 bg-blue-800 text-white p-4 rounded-lg text-center">
                        <p className="text-xl"><strong>Best For:</strong> Structured data, predictions, high-stakes decisions requiring explainability</p>
                    </div>
                </div>
            )
        },

        // Slide 8: Generative AI Deep Dive
        {
            title: "Generative AI",
            content: (
                <div className="p-12">
                    <div className="flex items-center mb-8">
                        <Sparkles className="w-12 h-12 mr-4 text-green-800" aria-hidden />
                        <h2 className="text-4xl font-bold text-green-800">Generative AI: The Creator</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-2xl font-semibold mb-4 text-slate-800">What It Does</h3>
                            <ul className="space-y-2 text-slate-700 mb-6">
                                <li>• Creates new content</li>
                                <li>• Generates text, images, code</li>
                                <li>• Natural language interaction</li>
                                <li>• Creative problem-solving</li>
                            </ul>

                            <h3 className="text-2xl font-semibold mb-4 text-slate-800">Real Examples</h3>
                            <div className="space-y-2 bg-green-50 p-4 rounded-lg">
                                <p className="font-medium">• ChatGPT, Claude, Gemini</p>
                                <p>• DALL-E, Midjourney (images)</p>
                                <p>• GitHub Copilot (code)</p>
                                <p>• Content writing tools</p>
                                <p>• Personalized messaging <Star className="inline w-4 h-4 text-amber-500 ml-1" aria-hidden /></p>
                            </div>
                        </div>

                        <div>
                            <div className="bg-green-50 p-6 rounded-lg mb-4 border-l-4 border-green-500">
                                <h3 className="text-xl font-semibold mb-3 text-green-800 flex items-center gap-2">
                                  <CheckCircle2 className="w-5 h-5 text-green-600" aria-hidden />
                                  Strengths
                                </h3>
                                <ul className="space-y-1 text-slate-700">
                                    <li>• Creates original content</li>
                                    <li>• Flexible across tasks</li>
                                    <li>• Natural language interface</li>
                                    <li>• Handles unstructured data</li>
                                    <li>• Rapid prototyping</li>
                                </ul>
                            </div>

                            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                                <h3 className="text-xl font-semibold mb-3 text-red-800 flex items-center gap-2">
                                  <XCircle className="w-5 h-5 text-red-600" aria-hidden />
                                  Limitations
                                </h3>
                                <ul className="space-y-1 text-slate-700">
                                    <li>• Hallucinates facts</li>
                                    <li>• Inconsistent outputs</li>
                                    <li>• Needs human oversight</li>
                                    <li>• Higher costs per query</li>
                                    <li>• Can inherit biases</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 bg-green-800 text-white p-4 rounded-lg text-center">
                        <p className="text-xl"><strong>Best For:</strong> Content creation, natural language tasks, creative work, rapid iteration</p>
                    </div>
                </div>
            )
        },

        // Slide 9: AI Agents Deep Dive
        {
            title: "AI Agents",
            content: (
                <div className="p-12">
                    <div className="flex items-center mb-8">
                        <Bot className="w-12 h-12 mr-4 text-purple-800" aria-hidden />
                        <h2 className="text-4xl font-bold text-purple-800">AI Agents: The Autonomous Doer</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-8">
                        <div>
                            <h3 className="text-2xl font-semibold mb-4 text-slate-800">What It Does</h3>
                            <ul className="space-y-2 text-slate-700 mb-6">
                                <li>• Takes autonomous action</li>
                                <li>• Plans multi-step workflows</li>
                                <li>• Makes decisions</li>
                                <li>• Operates 24/7</li>
                            </ul>

                            <h3 className="text-2xl font-semibold mb-4 text-slate-800">Real Examples</h3>
                            <div className="space-y-2 bg-purple-50 p-4 rounded-lg">
                                <p>• Customer service automation</p>
                                <p>• Sales follow-up workflows</p>
                                <p>• Software testing agents</p>
                                <p>• Order processing systems</p>
                                <p className="font-medium">• Emerging technology <Star className="inline w-4 h-4 text-amber-500 ml-1" aria-hidden /></p>
                            </div>
                        </div>

                        <div>
                            <div className="bg-green-50 p-6 rounded-lg mb-4 border-l-4 border-green-500">
                                <h3 className="text-xl font-semibold mb-3 text-green-800 flex items-center gap-2">
                                  <CheckCircle2 className="w-5 h-5 text-green-600" aria-hidden />
                                  Strengths
                                </h3>
                                <ul className="space-y-1 text-slate-700">
                                    <li>• Autonomous operation</li>
                                    <li>• Scales effortlessly</li>
                                    <li>• Handles complex workflows</li>
                                    <li>• Real-time decision making</li>
                                    <li>• 13.7% average ROI</li>
                                </ul>
                            </div>

                            <div className="bg-red-50 p-6 rounded-lg border-l-4 border-red-500">
                                <h3 className="text-xl font-semibold mb-3 text-red-800 flex items-center gap-2">
                                  <XCircle className="w-5 h-5 text-red-600" aria-hidden />
                                  Limitations
                                </h3>
                                <ul className="space-y-1 text-slate-700">
                                    <li>• Complex to build</li>
                                    <li>• Unpredictable behavior</li>
                                    <li>• Requires governance</li>
                                    <li>• Integration challenges</li>
                                    <li>• Still maturing (2024-2025)</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 bg-purple-800 text-white p-4 rounded-lg text-center">
                        <p className="text-xl"><strong>Best For:</strong> Repetitive workflows, 24/7 operation, time-sensitive processes</p>
                    </div>
                </div>
            )
        },

        // Slide 10: The Spectrum
        {
            title: "The AI Spectrum",
            content: (
                <div className="p-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-8">The Reality: It's a Continuum</h2>

                    <div className="mb-8 bg-gradient-to-r from-blue-100 via-green-100 to-purple-100 p-8 rounded-xl">
                        <div className="flex items-center justify-between mb-4">
                            <div className="text-center flex-1">
                                <BarChart3 className="w-8 h-8 mb-2 text-slate-700 mx-auto" aria-hidden />
                                <p className="font-semibold">Traditional AI</p>
                                <p className="text-sm text-slate-600">Analytics</p>
                            </div>
                            <div className="text-2xl text-slate-400">→</div>
                            <div className="text-center flex-1">
                                <Sparkles className="w-8 h-8 mb-2 text-slate-700 mx-auto" aria-hidden />
                                <p className="font-semibold">GenAI</p>
                                <p className="text-sm text-slate-600">ChatGPT</p>
                            </div>
                            <div className="text-2xl text-slate-400">→</div>
                            <div className="text-center flex-1 bg-yellow-100 p-3 rounded-lg border-2 border-yellow-400">
                                <Wrench className="w-8 h-8 mb-2 text-slate-700 mx-auto" aria-hidden />
                                <p className="font-semibold">Tool-Augmented</p>
                                <p className="text-sm text-slate-600">ChatGPT+Tools/OCR</p>
                                <p className="text-xs text-yellow-700 font-semibold mt-1">Next slide!</p>
                            </div>
                            <div className="text-2xl text-slate-400">→</div>
                            <div className="text-center flex-1">
                                <Bot className="w-8 h-8 mb-2 text-slate-700 mx-auto" aria-hidden />
                                <p className="font-semibold">Agents</p>
                                <p className="text-sm text-slate-600">Autonomous</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold mb-3">RAG: The Bridge</h3>
                            <p className="text-slate-700 mb-2"><strong>Retrieval Augmented Generation</strong></p>
                            <p className="text-slate-600 mb-3">Combines Traditional AI (search) + GenAI (creation)</p>
                            <div className="bg-white p-3 rounded text-sm">
                                Search your docs → Feed to GenAI → Grounded answers
                            </div>
                            <p className="mt-3 text-sm text-slate-600"><strong>Use for:</strong> Accurate responses with your company data</p>
                            <p className="mt-2 text-xs text-blue-600 italic">*RAG is one example of "Tool Use" - more on next slide</p>
                        </div>

                        <div className="bg-purple-50 p-6 rounded-lg">
                            <h3 className="text-xl font-semibold mb-3">Compound Systems</h3>
                            <p className="text-slate-700 mb-2"><strong>Multiple AI types working together</strong></p>
                            <p className="text-slate-600 mb-3">Best solutions combine approaches</p>
                            <div className="bg-white p-3 rounded text-sm">
                                Traditional AI (routing) + GenAI (content) + Agent (workflow)
                            </div>
                            <p className="mt-3 text-sm text-slate-600"><strong>Result:</strong> Better than any single type alone</p>
                        </div>
                    </div>

                    <div className="bg-slate-800 text-white p-6 rounded-xl text-center">
                        <p className="text-2xl font-semibold">Most Real Solutions Are Hybrid Systems</p>
                        <p className="text-lg mt-2 text-slate-300">Don't think "which one?" — think "which combination?"</p>
                    </div>
                </div>
            )
        },

        // Slide 11: Tool Use
        {
            title: "Tool Use: The Missing Link",
            content: (
                <div className="p-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-8">Tool Use: The Bridge Between GenAI and Agents</h2>

                    <div className="mb-6 bg-gradient-to-r from-green-100 via-yellow-100 to-purple-100 p-6 rounded-xl">
                        <div className="flex items-center justify-between">
                            <div className="text-center flex-1">
                                <Sparkles className="w-8 h-8 mb-2 text-slate-700 mx-auto" aria-hidden />
                                <p className="font-semibold">Pure GenAI</p>
                                <p className="text-sm text-slate-600">Just generates text</p>
                            </div>
                            <div className="text-2xl text-slate-400">→</div>
                            <div className="text-center flex-1 bg-white p-4 rounded-lg border-2 border-yellow-400">
                                <Wrench className="w-8 h-8 mb-2 text-slate-700 mx-auto" aria-hidden />
                                <p className="font-semibold text-yellow-800">Tool-Augmented GenAI</p>
                                <p className="text-sm text-slate-600">Can use tools when needed</p>
                            </div>
                            <div className="text-2xl text-slate-400">→</div>
                            <div className="text-center flex-1">
                                <Bot className="w-8 h-8 mb-2 text-slate-700 mx-auto" aria-hidden />
                                <p className="font-semibold">Full Agents</p>
                                <p className="text-sm text-slate-600">Autonomous tool orchestration</p>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6 mb-6">
                        <div className="bg-blue-50 p-6 rounded-xl border-l-4 border-blue-500">
                            <h3 className="text-2xl font-semibold mb-4 text-blue-800">What is Tool Use?</h3>
                            <p className="text-slate-700 mb-4">GenAI models that can call external tools, functions, or APIs to enhance their capabilities</p>

                            <div className="bg-white p-4 rounded-lg mb-4">
                                <h4 className="font-semibold mb-2">How It Works:</h4>
                                <ol className="text-sm space-y-2 text-slate-700">
                                    <li>1. User asks a question</li>
                                    <li>2. AI decides if it needs a tool</li>
                                    <li>3. AI calls the tool and gets result</li>
                                    <li>4. AI incorporates result into response</li>
                                </ol>
                            </div>

                            <p className="text-sm text-slate-600 italic">Your OCR question? That's tool use! ChatGPT calls an image analysis tool.</p>
                        </div>

                        <div className="bg-green-50 p-6 rounded-xl border-l-4 border-green-500">
                            <h3 className="text-2xl font-semibold mb-4 text-green-800">Common Tools</h3>

                            <div className="grid grid-cols-2 gap-3 text-sm">
                                <div className="bg-white p-3 rounded">
                                    <p className="font-semibold">🔍 Web Search</p>
                                    <p className="text-xs text-slate-600">ChatGPT browsing</p>
                                </div>
                                <div className="bg-white p-3 rounded">
                                    <p className="font-semibold">🖼️ OCR / Vision</p>
                                    <p className="text-xs text-slate-600">Image analysis</p>
                                </div>
                                <div className="bg-white p-3 rounded">
                                    <p className="font-semibold">💻 Code Execution</p>
                                    <p className="text-xs text-slate-600">Run Python</p>
                                </div>
                                <div className="bg-white p-3 rounded">
                                    <p className="font-semibold flex items-center gap-2 justify-center"><Calculator className="w-4 h-4" aria-hidden /> Calculator</p>
                                    <p className="text-xs text-slate-600">Precise math</p>
                                </div>
                                <div className="bg-white p-3 rounded">
                                    <p className="font-semibold">📄 File Reading</p>
                                    <p className="text-xs text-slate-600">PDF, Excel</p>
                                </div>
                                <div className="bg-white p-3 rounded border-2 border-orange-400">
                                    <p className="font-semibold">📚 RAG</p>
                                    <p className="text-xs text-slate-600">Knowledge base search</p>
                                </div>
                                <div className="bg-white p-3 rounded">
                                    <p className="font-semibold flex items-center gap-2 justify-center"><BarChart3 className="w-4 h-4" aria-hidden /> Database Queries</p>
                                    <p className="text-xs text-slate-600">SQL execution</p>
                                </div>
                                <div className="bg-white p-3 rounded">
                                    <p className="font-semibold">📧 Email/Calendar</p>
                                    <p className="text-xs text-slate-600">Access systems</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="bg-orange-50 p-6 rounded-xl">
                            <h3 className="text-xl font-semibold mb-3 text-orange-800">RAG: A Specific Tool Pattern</h3>
                            <p className="text-slate-700 mb-3"><strong>Retrieval Augmented Generation</strong></p>
                            <p className="text-sm text-slate-600 mb-3">RAG is just one specific way of using tools - searching your company's knowledge base</p>
                            <div className="bg-white p-3 rounded text-sm">
                                <p className="font-mono text-xs">
                                    User question → <span className="text-blue-600">Tool: Search docs</span> → Get relevant info → GenAI creates answer with context
                                </p>
                            </div>
                            <p className="text-xs text-slate-600 mt-2"><strong>Why special?</strong> Combines accuracy (Traditional AI search) with natural language (GenAI)</p>
                        </div>

                        <div className="bg-purple-50 p-6 rounded-xl">
                            <h3 className="text-xl font-semibold mb-3 text-purple-800">Tool Use vs Agents</h3>

                            <div className="space-y-3 text-sm">
                                <div className="bg-white p-3 rounded">
                                    <p className="font-semibold text-yellow-700 mb-1">Tool-Augmented GenAI:</p>
                                    <p className="text-slate-600">• Waits for your prompt</p>
                                    <p className="text-slate-600">• Uses tools within single turn</p>
                                    <p className="text-slate-600">• Example: "Search web and answer"</p>
                                </div>

                                <div className="bg-white p-3 rounded">
                                    <p className="font-semibold text-purple-700 mb-1">Full Agents:</p>
                                    <p className="text-slate-600">• Operates autonomously</p>
                                    <p className="text-slate-600">• Orchestrates tools across time</p>
                                    <p className="text-slate-600">• Example: Monitors, searches, acts, updates</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 bg-slate-800 text-white p-6 rounded-xl text-center">
                        <p className="text-2xl font-semibold">Tool Use = The Evolution Step Between GenAI and Agents</p>
                        <p className="text-lg mt-2 text-slate-300">Modern LLMs (ChatGPT, Claude, Gemini) all have tool use capabilities</p>
                    </div>
                </div>
            )
        },

        // Slide 12: Decision Framework
        {
            title: "When to Use What",
            content: (
                <div className="p-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-8">Decision Framework</h2>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="bg-slate-800 text-white">
                                    <th className="p-3 text-left">Your Need</th>
                                    <th className="p-3 text-left">Right Choice</th>
                                    <th className="p-3 text-left">Why</th>
                                    <th className="p-3 text-left">Wrong Choice</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="bg-blue-50">
                                    <td className="p-3">Analyze customer patterns</td>
                                    <td className="p-3 font-semibold text-blue-800">Traditional AI</td>
                                    <td className="p-3">Pattern recognition, low cost</td>
                                    <td className="p-3 text-red-600">Frontier GenAI (10-50x cost)</td>
                                </tr>
                                <tr className="bg-white">
                                    <td className="p-3">Score/classify leads</td>
                                    <td className="p-3 font-semibold text-blue-800">Traditional AI</td>
                                    <td className="p-3">High accuracy, explainable</td>
                                    <td className="p-3 text-red-600">GenAI (hallucinates)</td>
                                </tr>
                                <tr className="bg-green-50">
                                    <td className="p-3">Write marketing content</td>
                                    <td className="p-3 font-semibold text-green-800">GenAI</td>
                                    <td className="p-3">Creative, natural language</td>
                                    <td className="p-3 text-red-600">Traditional AI (can't create)</td>
                                </tr>
                                <tr className="bg-white">
                                    <td className="p-3">Answer company FAQs</td>
                                    <td className="p-3 font-semibold text-orange-800">RAG</td>
                                    <td className="p-3">Accurate + conversational</td>
                                    <td className="p-3 text-red-600">Pure GenAI (makes up policies)</td>
                                </tr>
                                <tr className="bg-green-50">
                                    <td className="p-3">Draft personalized emails</td>
                                    <td className="p-3 font-semibold text-green-800">GenAI</td>
                                    <td className="p-3">Flexible, contextual</td>
                                    <td className="p-3 text-red-600">Traditional AI (too rigid)</td>
                                </tr>
                                <tr className="bg-purple-50">
                                    <td className="p-3">24/7 order processing</td>
                                    <td className="p-3 font-semibold text-purple-800">Agent</td>
                                    <td className="p-3">Autonomous, scalable</td>
                                    <td className="p-3 text-red-600">Manual GenAI (not scalable)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div className="mt-8 grid grid-cols-3 gap-4">
                        <div className="bg-blue-100 p-4 rounded-lg text-center">
                            <p className="text-2xl font-bold text-blue-800">Traditional AI</p>
                            <p className="text-sm mt-2">Structured data + prediction</p>
                        </div>
                        <div className="bg-green-100 p-4 rounded-lg text-center">
                            <p className="text-2xl font-bold text-green-800">Generative AI</p>
                            <p className="text-sm mt-2">Content + natural language</p>
                        </div>
                        <div className="bg-purple-100 p-4 rounded-lg text-center">
                            <p className="text-2xl font-bold text-purple-800">AI Agents</p>
                            <p className="text-sm mt-2">Workflows + autonomy</p>
                        </div>
                    </div>
                </div>
            )
        },

        // Slide 13: Real Example
        {
            title: "Real Example: SQE Lead System",
            content: (
                <div className="p-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-8">Practical Example: Our SQE Lead System</h2>

                    <div className="grid grid-cols-2 gap-8 mb-8">
                        <div className="bg-green-50 border-2 border-green-400 p-6 rounded-xl">
                            <h3 className="text-2xl font-semibold text-green-800 mb-4 flex items-center gap-2">
                                <CheckCircle2 className="w-6 h-6 text-green-600" aria-hidden />
                                What We Do Right
                            </h3>
                            <div className="space-y-4">
                                <div className="bg-white p-4 rounded-lg">
                                    <p className="font-semibold text-blue-800 mb-2">Traditional AI (90%)</p>
                                    <ul className="text-sm space-y-1 text-slate-600">
                                        <li>• Lead scoring with propensity models</li>
                                        <li>• Demographic & geographic filtering</li>
                                        <li>• Product recommendations</li>
                                        <li>• Cohort analysis</li>
                                    </ul>
                                </div>
                                <div className="bg-white p-4 rounded-lg">
                                    <p className="font-semibold text-green-800 mb-2">GenAI (10%)</p>
                                    <ul className="text-sm space-y-1 text-slate-600">
                                        <li>• Personalized messaging (if implemented)</li>
                                        <li>• Email content generation</li>
                                    </ul>
                                </div>
                                <p className="text-center font-semibold text-green-700 mt-4 flex items-center justify-center gap-2">
                                    <CheckCircle2 className="w-5 h-5 text-green-600" aria-hidden />
                                    Cost-Effective Mix!
                                </p>
                            </div>
                        </div>

                        <div className="bg-red-50 border-2 border-red-400 p-6 rounded-xl">
                            <h3 className="text-2xl font-semibold text-red-800 mb-4 flex items-center gap-2">
                                <XCircle className="w-6 h-6 text-red-600" aria-hidden />
                                If We Got It Wrong
                            </h3>
                            <div className="space-y-4">
                                <div className="bg-white p-4 rounded-lg">
                                    <p className="font-semibold text-red-800 mb-2">Using Frontier GenAI for Scoring</p>
                                    <p className="text-sm text-slate-600 flex items-center gap-2"><XCircle className="w-4 h-4 text-red-600" aria-hidden /> 10-50x higher costs for simple pattern recognition</p>
                                </div>
                                <div className="bg-white p-4 rounded-lg">
                                    <p className="font-semibold text-red-800 mb-2">Using Traditional AI for Personalization</p>
                                    <p className="text-sm text-slate-600 flex items-center gap-2"><XCircle className="w-4 h-4 text-red-600" aria-hidden /> Too rigid, poor customer experience</p>
                                </div>
                                <div className="bg-white p-4 rounded-lg">
                                    <p className="font-semibold text-red-800 mb-2">Full Agent Auto-Sending</p>
                                    <p className="text-sm text-slate-600 flex items-center gap-2"><XCircle className="w-4 h-4 text-red-600" aria-hidden /> Risky without mature workflows</p>
                                </div>
                                <p className="text-center font-semibold text-red-700 mt-4 flex items-center justify-center gap-2">
                                    <XCircle className="w-5 h-5 text-red-600" aria-hidden />
                                    Wasted Budget!
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-800 text-white p-6 rounded-xl">
                        <p className="text-xl text-center">
                            <strong>The Lesson:</strong> Use the right tool for each job. Traditional AI for 90% of the work keeps costs down while maintaining accuracy.
                        </p>
                    </div>
                </div>
            )
        },

        // Slide 14: Key Takeaways
        {
            title: "Key Takeaways",
            content: (
                <div className="p-12">
                    <h2 className="text-4xl font-bold text-slate-800 mb-8 text-center">6 Things to Remember</h2>

                    <div className="grid grid-cols-2 gap-6">
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                            <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-700 font-semibold">1</div>
                            <h3 className="text-xl font-semibold mb-2">AI Isn't One Thing</h3>
                            <p className="text-slate-700">Three types evolved at different times. Each has specific strengths and costs.</p>
                        </div>

                        <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                            <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-700 font-semibold">2</div>
                            <h3 className="text-xl font-semibold mb-2">The "iPhone Moment"</h3>
                            <p className="text-slate-700">ChatGPT made AI accessible. Enterprise adoption jumped 50% → 72%. Agent era just beginning.</p>
                        </div>

                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                            <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-700 font-semibold">3</div>
                            <h3 className="text-xl font-semibold mb-2">Match Problem to Technology</h3>
                            <p className="text-slate-700">Structured data = Traditional. Content creation = GenAI. Workflows = Agents.</p>
                        </div>

                        <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl">
                            <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-700 font-semibold">4</div>
                            <h3 className="text-xl font-semibold mb-2">Understand Limitations</h3>
                            <p className="text-slate-700">Traditional: rigid. GenAI: hallucinates. Agents: complex. All need human oversight.</p>
                        </div>

                        <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-xl">
                            <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-700 font-semibold">5</div>
                            <h3 className="text-xl font-semibold mb-2">Cost Matters</h3>
                            <p className="text-slate-700">Small models are 10-50x cheaper. Don't use a sledgehammer to crack a nut.</p>
                        </div>

                        <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-xl">
                            <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-slate-200 text-slate-700 font-semibold">6</div>
                            <h3 className="text-xl font-semibold mb-2">Start Simple</h3>
                            <p className="text-slate-700">Prompting → RAG → Fine-tuning → Agents. Add complexity only when needed.</p>
                        </div>
                    </div>

                    <div className="mt-8 bg-slate-800 text-white p-8 rounded-xl text-center">
                        <p className="text-3xl font-bold mb-3">The Bottom Line</p>
                        <p className="text-xl">"Use the right AI for the job, not the newest AI."</p>
                        <p className="text-lg mt-4 text-slate-300">Most problems need Traditional AI or simple GenAI, not cutting-edge agents.</p>
                    </div>
                </div>
            )
        },

        // Slide 15: Q&A
        {
            title: "Q&A",
            content: (
                <div className="flex flex-col items-center justify-center h-full text-center px-8">
                    <MessageSquare className="w-24 h-24 text-slate-800 mb-8" aria-hidden />
                    <h2 className="text-5xl font-bold text-slate-800 mb-6">Questions & Discussion</h2>
                    <p className="text-2xl text-slate-600 mb-12">Let's talk about your specific use cases</p>

                    <div className="grid grid-cols-3 gap-6 w-full max-w-4xl">
                        <div className="bg-blue-50 p-6 rounded-lg">
                            <p className="text-lg font-semibold">Which AI type?</p>
                        </div>
                        <div className="bg-green-50 p-6 rounded-lg">
                            <p className="text-lg font-semibold">Cost concerns?</p>
                        </div>
                        <div className="bg-purple-50 p-6 rounded-lg">
                            <p className="text-lg font-semibold">Implementation?</p>
                        </div>
                    </div>
                </div>
            )
        }
    ];
