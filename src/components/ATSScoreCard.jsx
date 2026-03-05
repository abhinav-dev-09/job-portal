import { Target } from 'lucide-react';

const ATSScoreCard = ({ score }) => {
    const getScoreColor = (s) => {
        if (s >= 80) return '#2563EB'; // Corporate Blue
        if (s >= 50) return '#F59E0B'; // Warning Orange
        return '#EF4444'; // Error Red
    };

    return (
        <div className="section-card flex flex-col items-center justify-center text-center p-8">
            <div className="relative mb-6">
                <svg className="w-32 h-32">
                    <circle
                        className="text-[var(--border)]"
                        strokeWidth="8"
                        stroke="currentColor"
                        fill="transparent"
                        r="58"
                        cx="64"
                        cy="64"
                    />
                    <circle
                        className="transition-all duration-1000 ease-out"
                        strokeWidth="8"
                        strokeDasharray={364.4}
                        strokeDashoffset={364.4 - (364.4 * score) / 100}
                        strokeLinecap="round"
                        stroke={getScoreColor(score)}
                        fill="transparent"
                        r="58"
                        cx="64"
                        cy="64"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-center items-center justify-center">
                    <span className="text-3xl font-bold" style={{ color: getScoreColor(score) }}>{score}%</span>
                </div>
            </div>
            <h3 className="text-xl font-bold flex items-center gap-2">
                <Target size={20} color="var(--primary)" /> ATS Score
            </h3>
            <p className="text-light mt-2">
                {score >= 80 ? "Excellent match! You're ready to apply." :
                    score >= 50 ? "Good start, but could use some optimization." :
                        "Low match. Consider adding more relevant keywords."}
            </p>
        </div>
    );
};

export default ATSScoreCard;
