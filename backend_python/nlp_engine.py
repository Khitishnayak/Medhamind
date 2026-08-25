"""
Medhamind Python NLP Engine
Mental Health Sentiment, Emotion Recognition, Cognitive Distortion Classifier & Crisis Triage
"""

import re
import json
from typing import Dict, List, Any, Optional

class MentalHealthNLPEngine:
    def __init__(self):
        # Crisis / Emergency Indicators
        self.crisis_patterns = [
            r"\b(kill myself|want to die|suicide|end my life|end it all|cut myself|self harm|better off dead|no reason to live)\b",
            r"\b(can't go on|give up on life|overdose|hurt myself|hanging myself|worthless to live)\b"
        ]
        
        # Emotion Lexicons
        self.emotion_lexicon = {
            "anxiety": [
                "anxious", "panic", "panicking", "racing heart", "scared", "terrified",
                "nervous", "shaking", "restless", "dread", "worry", "worried", "fear",
                "hyperventilating", "overwhelmed", "exam stress", "interview anxiety"
            ],
            "sadness": [
                "depressed", "sad", "hopeless", "empty", "lonely", "crying", "tears",
                "miserable", "heartbroken", "exhausted", "unhappy", "worthless", "grief"
            ],
            "anger": [
                "angry", "furious", "mad", "frustrated", "irritated", "rage", "annoyed",
                "hateful", "resentful", "unfair"
            ],
            "burnout": [
                "burnout", "burnt out", "drained", "no motivation", "fatigued", "tired",
                "overworked", "can't focus", "brain fog", "pressure", "deadlines"
            ],
            "positive_growth": [
                "calm", "peaceful", "better", "hopeful", "grateful", "relaxed", "grounded",
                "relieved", "happy", "thankful", "optimistic"
            ]
        }
        
        # Cognitive Distortion Rules
        self.distortions_catalog = [
            {
                "id": "catastrophizing",
                "name": "Catastrophizing",
                "pattern": r"\b(ruined|disaster|worst case|end of the world|everything is over|doomed|destroy my life|never recover)\b",
                "explanation": "Assuming the absolute worst-case scenario will occur and exaggerating its consequences.",
                "reframe_guidance": "What is the most realistic, probable outcome? If challenges arise, what resources do you have to manage them?"
            },
            {
                "id": "all_or_nothing",
                "name": "All-or-Nothing Thinking",
                "pattern": r"\b(complete failure|total failure|100% ruined|either perfect or nothing|worthless if not best)\b",
                "explanation": "Viewing complex human situations in rigid black-and-white extremes.",
                "reframe_guidance": "Look for the nuanced middle ground. What partial progress or learnings occurred?"
            },
            {
                "id": "mind_reading",
                "name": "Mind Reading / Social Comparison",
                "pattern": r"\b(they all hate me|everyone thinks I'm|judging me|disappointed in me|log kya kahenge|relatives think)\b",
                "explanation": "Assuming you know what other people are thinking without objective proof.",
                "reframe_guidance": "What are other neutral explanations for their behavior that have nothing to do with judging you?"
            },
            {
                "id": "overgeneralization",
                "name": "Overgeneralization",
                "pattern": r"\b(always happen to me|never succeed|every single time|nothing ever works|always fail)\b",
                "explanation": "Extracting a single negative event and applying it as a permanent rule of defeat.",
                "reframe_guidance": "Notice words like 'always' or 'never'. What past exceptions prove this is temporary?"
            },
            {
                "id": "should_statements",
                "name": "Should / Must Statements",
                "pattern": r"\b(i should never|i must always|i should have known|i ought to be perfect|sharma ji ka beta)\b",
                "explanation": "Imposing rigid demands on yourself that breed guilt, inadequacy, and burnout.",
                "reframe_guidance": "Can we replace 'I must' with 'I would prefer to, but it is okay to be human and take time'?"
            },
            {
                "id": "emotional_reasoning",
                "name": "Emotional Reasoning",
                "pattern": r"\b(i feel like a failure so i am|i feel like an imposter|feel like a burden so i must be)\b",
                "explanation": "Treating strong negative emotions as factual evidence of reality.",
                "reframe_guidance": "Emotions are valid feelings, but emotions are not objective facts. What does the real evidence show?"
            }
        ]

    def assess_crisis_risk(self, text: str) -> Dict[str, Any]:
        """Evaluates emergency crisis risk from user input."""
        lower_text = text.lower()
        
        for pattern in self.crisis_patterns:
            if re.search(pattern, lower_text):
                return {
                    "is_crisis": True,
                    "risk_level": "CRITICAL",
                    "action_required": "IMMEDIATE_HOTLINE_TRIAGE",
                    "suggested_hotlines": [
                        {"name": "Tele-MANAS (India)", "number": "14416"},
                        {"name": "KIRAN Helpline (India)", "number": "1800-599-0019"},
                        {"name": "Vandrevala Foundation", "number": "+91 9999 666 555"},
                        {"name": "US/Canada Lifeline", "number": "988"},
                        {"name": "UK Samaritans", "number": "116 123"}
                    ]
                }
                
        return {
            "is_crisis": False,
            "risk_level": "NORMAL",
            "action_required": "SUPPORTIVE_COUNSELING"
        }

    def detect_emotions(self, text: str) -> Dict[str, Any]:
        """Identifies dominant emotions and stress markers."""
        lower_text = text.lower()
        scores = {}
        
        for emotion, keywords in self.emotion_lexicon.items():
            count = sum(1 for kw in keywords if kw in lower_text)
            scores[emotion] = count
            
        total_hits = sum(scores.values())
        dominant_emotion = max(scores, key=scores.get) if total_hits > 0 else "neutral"
        
        # Calculate stress index (0 to 100)
        stress_signals = scores["anxiety"] * 2.5 + scores["sadness"] * 2.0 + scores["burnout"] * 2.0 + scores["anger"] * 1.5
        stress_level = min(100, int(stress_signals * 15))
        
        return {
            "dominant_emotion": dominant_emotion,
            "emotion_breakdown": scores,
            "stress_index": stress_level,
            "stress_category": "High" if stress_level >= 65 else ("Moderate" if stress_level >= 30 else "Mild/Low")
        }

    def identify_cognitive_distortions(self, text: str) -> List[Dict[str, Any]]:
        """Scans input for CBT cognitive distortions."""
        lower_text = text.lower()
        detected = []
        
        for item in self.distortions_catalog:
            if re.search(item["pattern"], lower_text):
                detected.append({
                    "id": item["id"],
                    "name": item["name"],
                    "explanation": item["explanation"],
                    "reframe_guidance": item["reframe_guidance"]
                })
                
        return detected

    def recommend_interventions(self, emotion_data: Dict[str, Any], is_crisis: bool) -> List[Dict[str, str]]:
        """Recommends specific somatic, pranayama, or CBT exercises based on NLP signals."""
        if is_crisis:
            return [{
                "type": "crisis_hotlines",
                "title": "24/7 Crisis Support (Tele-MANAS 14416 / KIRAN 1800-599-0019)",
                "description": "Immediate connection with free professional clinical counselors."
            }]
            
        dom = emotion_data.get("dominant_emotion", "neutral")
        stress = emotion_data.get("stress_index", 0)
        
        recommendations = []
        
        if dom == "anxiety" or stress >= 50:
            recommendations.append({
                "type": "pranayama",
                "title": "Sama Vritti & Bhramari Pranayama",
                "description": "4-4-4-4 Box breathing and Humming Bee breath to decelerate heart rate."
            })
            recommendations.append({
                "type": "sensory_grounding",
                "title": "5-4-3-2-1 Sensory Grounding",
                "description": "Anchor attention in physical environment to interrupt panic loops."
            })
        elif dom == "sadness":
            recommendations.append({
                "type": "cbt_reframing",
                "title": "CBT Thought Record",
                "description": "Examine self-critical beliefs and formulate compassionate alternative thoughts."
            })
            recommendations.append({
                "type": "self_compassion",
                "title": "Maitri & Self-Compassion Break",
                "description": "Dr. Kristin Neff's 3-step practice for soothing emotional pain."
            })
        elif dom == "burnout":
            recommendations.append({
                "type": "micro_rest",
                "title": "Yoga Nidra & Somatic Decompression",
                "description": "5-minute guided body scan to release physical muscle tension."
            })
        else:
            recommendations.append({
                "type": "active_listening",
                "title": "Empathetic Reflection",
                "description": "Explore thoughts in a psychologically safe space."
            })
            
        return recommendations

    def analyze(self, text: str) -> Dict[str, Any]:
        """Performs full NLP diagnostic analysis on user input."""
        crisis_info = self.assess_crisis_risk(text)
        emotion_info = self.detect_emotions(text)
        distortions = self.identify_cognitive_distortions(text)
        interventions = self.recommend_interventions(emotion_info, crisis_info["is_crisis"])
        
        return {
            "text_length": len(text),
            "crisis": crisis_info,
            "emotions": emotion_info,
            "cognitive_distortions": distortions,
            "recommended_interventions": interventions
        }

if __name__ == "__main__":
    engine = MentalHealthNLPEngine()
    sample = "I'm having severe exam anxiety for my JEE/NEET, feel like a total failure and Sharma ji ka beta is way ahead."
    result = engine.analyze(sample)
    print(json.dumps(result, indent=2))

