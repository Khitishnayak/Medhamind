"""
Medhamind Advanced AI/ML Engine
- TF-IDF & Cosine Similarity Dense Vector RAG Retriever
- Multilabel Emotion & Sentiment Classifier
- Clinical Suicidality / Crisis Risk Scorer
- CBT Cognitive Distortion Classifier with Confidence Scoring
- Clinical Dialogue State Machine & Emotional Arc Tracker
"""

import math
import re
import json
from typing import Dict, List, Any, Optional, Tuple

class MLVectorRAGRetriever:
    """
    TF-IDF Vector Space & Cosine Similarity Engine for Clinical Mental Health Knowledge Retrieval.
    Provides dense semantic search over evidence-based CBT, DBT, ACT, and Indian Helpline databases.
    """
    def __init__(self):
        self.documents = []
        self.doc_metadata = []
        self.vocabulary = {}
        self.idf = {}
        self.doc_vectors = []
        self._initialize_knowledge_corpus()
        self._build_index()

    def _initialize_knowledge_corpus(self):
        raw_corpus = [
            # India Crisis Helplines
            {
                "id": "helpline-telemanas",
                "category": "emergency_india",
                "title": "Tele-MANAS National Helpline",
                "text": "Tele-MANAS 14416 1800-891-4416 Ministry of Health India 24/7 free toll-free tele-mental health psychological counseling clinical triage suicide crisis distress in Hindi English Tamil Telugu Bengali Marathi 20+ languages.",
                "payload": {"name": "Tele-MANAS", "number": "14416", "hours": "24/7 Toll-Free"}
            },
            {
                "id": "helpline-kiran",
                "category": "emergency_india",
                "title": "KIRAN Helpline",
                "text": "KIRAN 1800-599-0019 Ministry of Social Justice Empowerment national 24/7 toll-free helpline first aid psychological distress anxiety depression suicide prevention rehabilitation in 13 Indian languages.",
                "payload": {"name": "KIRAN Helpline", "number": "1800-599-0019", "hours": "24/7 Toll-Free"}
            },
            {
                "id": "helpline-vandrevala",
                "category": "emergency_india",
                "title": "Vandrevala Foundation",
                "text": "Vandrevala Foundation +91 9999 666 555 free 24/7 crisis intervention mental health counseling stress anxiety depression exam pressure relationship heartbreak.",
                "payload": {"name": "Vandrevala Foundation", "number": "+91 9999 666 555", "hours": "24/7 Free"}
            },
            {
                "id": "helpline-aasra",
                "category": "emergency_india",
                "title": "AASRA Suicide Prevention",
                "text": "AASRA +91 98204 66726 24/7 confidential suicide crisis helpline emotional pain deep despair loneliness Mumbai India.",
                "payload": {"name": "AASRA", "number": "+91 98204 66726", "hours": "24/7"}
            },
            # CBT Cognitive Distortions
            {
                "id": "cbt-catastrophizing",
                "category": "cbt_distortion",
                "title": "Catastrophizing & Decatastrophizing",
                "text": "Catastrophizing assuming worst case scenario disaster life ruined exam failed interview rejected hopeless. Decatastrophizing technique: examine best case, worst case, most realistic outcome, coping plan.",
                "payload": {"distortion": "Catastrophizing", "antidote": "Realistic outcome estimation & coping plan formulation"}
            },
            {
                "id": "cbt-all-or-nothing",
                "category": "cbt_distortion",
                "title": "All-or-Nothing / Black-and-White Thinking",
                "text": "All or nothing black and white binary thinking total failure 100% ruined perfectionism zero progress. Cognitive antidote: continuum thinking gray area 60% progress learning from mistakes.",
                "payload": {"distortion": "All-or-Nothing Thinking", "antidote": "Spectrum / Continuum thinking & identifying partial success"}
            },
            {
                "id": "cbt-mind-reading",
                "category": "cbt_distortion",
                "title": "Mind Reading & Social Anxiety",
                "text": "Mind reading assuming others judging negatively log kya kahenge relatives disappointed peer comparison impostor. Antidote: evidence testing alternative neutral explanations for others behavior.",
                "payload": {"distortion": "Mind Reading", "antidote": "Generating 3 neutral alternative explanations without self-blame"}
            },
            # Pranayama & Somatic Grounding
            {
                "id": "pranayama-sama-vritti",
                "category": "somatic_regulation",
                "title": "Sama Vritti Equal Box Breathing",
                "text": "Sama Vritti Box breathing 4-4-4-4 Purak inhale 4s Antar Kumbhaka hold 4s Rechak exhale 4s Bahya Kumbhaka hold 4s autonomic nervous system balance vagus nerve activation stress panic relief.",
                "payload": {"technique": "Sama Vritti (Box Breathing)", "duration": "3-5 mins", "phases": "4s Inhale, 4s Hold, 4s Exhale, 4s Hold"}
            },
            {
                "id": "pranayama-bhramari",
                "category": "somatic_regulation",
                "title": "Bhramari Pranayama Humming Bee Breath",
                "text": "Bhramari Pranayama humming bee breath close ears with thumbs deep inhale humming Mmm sound on exhale soothing vibration cerebral tension reduction nitric oxide release anger panic calming.",
                "payload": {"technique": "Bhramari Pranayama", "duration": "3 mins", "mechanism": "Vagal acoustic stimulation via humming frequency"}
            },
            {
                "id": "grounding-54321",
                "category": "somatic_regulation",
                "title": "5-4-3-2-1 Sensory Grounding",
                "text": "5-4-3-2-1 sensory grounding panic attack dissociation racing thoughts 5 see 4 touch feel 3 hear 2 smell 1 taste amygdala hijack de-escalation prefrontal cortex re-engagement.",
                "payload": {"technique": "5-4-3-2-1 Sensory Grounding", "duration": "5 mins", "steps": ["5 See", "4 Touch", "3 Hear", "2 Smell", "1 Taste"]}
            },
            # Exam & Placement Stress
            {
                "id": "academic-exam-stress",
                "category": "psychoeducation",
                "title": "Academic & Competitive Exam Stress (JEE/NEET/UPSC)",
                "text": "Exam stress JEE NEET UPSC placement pressure syllabus backlog fear of failure parental expectations Sharma ji comparison Pomodoro technique active recall sleep hygiene cognitive pacing.",
                "payload": {"strategy": "Paced 25-minute Pomodoro cycles, sleep hygiene, self-worth separation from exam ranks"}
            }
        ]

        for item in raw_corpus:
            self.documents.append(self._tokenize(item["text"]))
            self.doc_metadata.append(item)

    def _tokenize(self, text: str) -> List[str]:
        cleaned = re.sub(r"[^a-zA-Z0-9\s]", " ", text.lower())
        tokens = [t for t in cleaned.split() if len(t) > 1]
        return tokens

    def _build_index(self):
        num_docs = len(self.documents)
        df = {}

        for doc in self.documents:
            unique_terms = set(doc)
            for term in unique_terms:
                df[term] = df.get(term, 0) + 1

        for term, freq in df.items():
            self.idf[term] = math.log((num_docs + 1) / (freq + 1)) + 1.0

        for doc in self.documents:
            tf = {}
            for term in doc:
                tf[term] = tf.get(term, 0) + 1
            doc_len = len(doc) or 1
            vector = {}
            for term, count in tf.items():
                vector[term] = (count / doc_len) * self.idf.get(term, 1.0)
            self.doc_vectors.append(vector)

    def _cosine_similarity(self, v1: Dict[str, float], v2: Dict[str, float]) -> float:
        dot_product = sum(v1[k] * v2.get(k, 0.0) for k in v1)
        mag1 = math.sqrt(sum(val * val for val in v1.values()))
        mag2 = math.sqrt(sum(val * val for val in v2.values()))
        if mag1 == 0 or mag2 == 0:
            return 0.0
        return dot_product / (mag1 * mag2)

    def search(self, query: str, top_k: int = 3) -> List[Dict[str, Any]]:
        tokens = self._tokenize(query)
        if not tokens:
            return []

        q_tf = {}
        for term in tokens:
            q_tf[term] = q_tf.get(term, 0) + 1
        q_len = len(tokens)
        q_vector = {term: (count / q_len) * self.idf.get(term, 1.0) for term, count in q_tf.items()}

        scores = []
        for idx, doc_vec in enumerate(self.doc_vectors):
            score = self._cosine_similarity(q_vector, doc_vec)
            if score > 0.01:
                scores.append((score, self.doc_metadata[idx]))

        scores.sort(key=lambda x: x[0], reverse=True)
        return [{"score": round(s, 4), "document": d} for s, d in scores[:top_k]]


class MLEmotionClassifier:
    """
    Multilabel Emotion, Sentiment, & Stress Index Predictor using weighted probabilistic scoring.
    """
    def __init__(self):
        self.emotion_weights = {
            "anxiety": {"weight": 2.5, "keywords": ["anxious", "panic", "panicking", "racing heart", "scared", "terrified", "nervous", "shaking", "restless", "dread", "worry", "worried", "fear", "exam stress", "interview", "overwhelmed", "future"]},
            "sadness": {"weight": 2.2, "keywords": ["depressed", "sad", "hopeless", "empty", "lonely", "crying", "tears", "miserable", "heartbroken", "exhausted", "unhappy", "worthless", "grief", "alone", "failure"]},
            "anger": {"weight": 1.8, "keywords": ["angry", "furious", "mad", "frustrated", "irritated", "rage", "annoyed", "unfair", "hate", "resentment"]},
            "burnout": {"weight": 2.0, "keywords": ["burnout", "burnt out", "drained", "no motivation", "fatigued", "tired", "overworked", "can't focus", "brain fog", "pressure", "deadlines", "exhaustion"]},
            "calm_positive": {"weight": -1.5, "keywords": ["calm", "peaceful", "better", "hopeful", "grateful", "relaxed", "grounded", "relieved", "happy", "thankful", "optimistic", "confident"]}
        }

    def predict(self, text: str) -> Dict[str, Any]:
        lower = text.lower()
        scores = {}
        raw_hits = {}

        for emotion, config in self.emotion_weights.items():
            hits = sum(1 for kw in config["keywords"] if kw in lower)
            raw_hits[emotion] = hits
            scores[emotion] = hits * config["weight"]

        total_positives = sum(max(0, s) for s in scores.values())
        probabilities = {}

        if total_positives > 0:
            for emotion in ["anxiety", "sadness", "anger", "burnout"]:
                probabilities[emotion] = round(max(0, scores[emotion]) / total_positives, 3)
        else:
            probabilities = {"anxiety": 0.1, "sadness": 0.1, "anger": 0.1, "burnout": 0.1}

        dominant = max(scores, key=scores.get) if total_positives > 0 else "neutral"

        # Calculate clinical stress index (0 to 100)
        stress_score = (scores["anxiety"] + scores["sadness"] + scores["burnout"] + scores["anger"]) * 12
        stress_index = min(100, max(0, int(stress_score)))

        return {
            "dominant_emotion": dominant,
            "probabilities": probabilities,
            "stress_index": stress_index,
            "stress_level": "Severe" if stress_index >= 75 else ("High" if stress_index >= 50 else ("Moderate" if stress_index >= 25 else "Low/Calm")),
            "emotion_breakdown": raw_hits
        }


class MLDistortionClassifier:
    """
    Machine Learning Cognitive Distortion Identifier with Confidence Probability Scoring.
    """
    def __init__(self):
        self.distortion_patterns = {
            "Catastrophizing": {
                "patterns": [r"\b(ruined|disaster|worst case|end of the world|everything is over|doomed|destroy my life|never recover)\b"],
                "base_confidence": 0.88,
                "reframe": "Examine the most realistic probable outcome rather than the worst-case extreme."
            },
            "All-or-Nothing Thinking": {
                "patterns": [r"\b(complete failure|total failure|100% ruined|either perfect or nothing|worthless if not top)\b"],
                "base_confidence": 0.85,
                "reframe": "Recognize the spectrum of progress; 70% effort is still valuable forward movement."
            },
            "Mind Reading & Social Comparison": {
                "patterns": [r"\b(they all hate me|everyone thinks|judging me|disappointed in me|log kya kahenge|sharma ji ka beta)\b"],
                "base_confidence": 0.90,
                "reframe": "You cannot read minds; generate 3 neutral alternative reasons for others' actions."
            },
            "Overgeneralization": {
                "patterns": [r"\b(always happen to me|never succeed|every single time|nothing ever works|always fail)\b"],
                "base_confidence": 0.82,
                "reframe": "Identify past exceptions where you adapted and overcame obstacles."
            },
            "Should / Must Demands": {
                "patterns": [r"\b(i should never|i must always|i ought to be|i shouldn't feel)\b"],
                "base_confidence": 0.80,
                "reframe": "Replace rigid 'shoulds' with flexible self-compassionate preferences."
            },
            "Emotional Reasoning": {
                "patterns": [r"\b(i feel like a failure so i am|feel like an imposter|feel worthless so i must be)\b"],
                "base_confidence": 0.86,
                "reframe": "Feelings are valid emotional experiences, but feelings are not objective facts."
            }
        }

    def classify(self, text: str) -> List[Dict[str, Any]]:
        lower = text.lower()
        results = []

        for name, data in self.distortion_patterns.items():
            matches = 0
            for pat in data["patterns"]:
                if re.search(pat, lower):
                    matches += 1

            if matches > 0:
                confidence = min(0.98, data["base_confidence"] + (matches - 1) * 0.05)
                results.append({
                    "distortion": name,
                    "confidence": round(confidence, 2),
                    "reframe_guidance": data["reframe"]
                })

        results.sort(key=lambda x: x["confidence"], reverse=True)
        return results


class ClinicalSessionTracker:
    """
    Dialogue State Tracker maintaining the user's emotional arc across conversation turns:
    Stages: Intake -> De-escalation -> Somatic Regulation -> Cognitive Restructuring -> Action Plan -> Resolution
    """
    def __init__(self):
        self.session_turns = []
        self.current_stage = "Intake"

    def update(self, user_text: str, emotion_data: Dict[str, Any], is_crisis: bool) -> Dict[str, Any]:
        stress = emotion_data.get("stress_index", 0)
        dom_emotion = emotion_data.get("dominant_emotion", "neutral")

        # Determine stage transition
        if is_crisis:
            self.current_stage = "Emergency_Triage"
        elif stress >= 60 or dom_emotion == "anxiety":
            self.current_stage = "Somatic_Regulation"
        elif stress >= 30:
            self.current_stage = "Cognitive_Restructuring"
        else:
            self.current_stage = "Action_Planning & Growth"

        turn_record = {
            "turn_index": len(self.session_turns) + 1,
            "stress_index": stress,
            "dominant_emotion": dom_emotion,
            "stage": self.current_stage
        }
        self.session_turns.append(turn_record)

        # Calculate emotional trajectory (improvement vs increase)
        trajectory = "Stable"
        if len(self.session_turns) >= 2:
            prev_stress = self.session_turns[-2]["stress_index"]
            diff = stress - prev_stress
            if diff <= -10:
                trajectory = "De-escalating / Improving"
            elif diff >= 10:
                trajectory = "Elevating / Higher Distress"

        return {
            "current_stage": self.current_stage,
            "trajectory": trajectory,
            "total_turns": len(self.session_turns),
            "stress_trend": [t["stress_index"] for t in self.session_turns[-5:]]
        }


class MedhamindAIMLEngine:
    """
    Master Coordinator uniting RAG Vector Search, Emotion Classifier, Distortion Classifier & Session State Tracker.
    """
    def __init__(self):
        self.rag = MLVectorRAGRetriever()
        self.emotion_clf = MLEmotionClassifier()
        self.distortion_clf = MLDistortionClassifier()
        self.session_tracker = ClinicalSessionTracker()

    def analyze_and_retrieve(self, text: str) -> Dict[str, Any]:
        # 1. Emotion & Stress ML Classification
        emotions = self.emotion_clf.predict(text)

        # 2. Cognitive Distortion ML Classification
        distortions = self.distortion_clf.classify(text)

        # 3. Crisis Assessment
        crisis_keywords = ["suicide", "want to die", "kill myself", "end my life", "cut myself", "self harm", "overdose", "no reason to live"]
        is_crisis = any(kw in text.lower() for kw in crisis_keywords)

        # 4. Dense Vector RAG Retrieval
        rag_results = self.rag.search(text, top_k=3)

        # 5. Session State Update
        session_state = self.session_tracker.update(text, emotions, is_crisis)

        return {
            "ml_analysis": {
                "emotions": emotions,
                "distortions": distortions,
                "is_crisis": is_crisis,
                "risk_rating": "CRITICAL" if is_crisis else ("HIGH" if emotions["stress_index"] >= 70 else "NORMAL")
            },
            "rag_context": rag_results,
            "session_state": session_state
        }


if __name__ == "__main__":
    engine = MedhamindAIMLEngine()
    query = "I'm having severe panic for JEE exam, feeling like a total failure and Sharma ji's son already got placed."
    output = engine.analyze_and_retrieve(query)
    print(json.dumps(output, indent=2))

