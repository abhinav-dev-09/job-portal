import { X } from 'lucide-react';

const SkillTag = ({ skill, onRemove, isRecommended }) => {
    return (
        <div className={`tag-item ${isRecommended ? 'border-dashed opacity-80' : ''}`}>
            {skill}
            {onRemove && (
                <X
                    size={14}
                    className="remove-tag"
                    onClick={onRemove}
                />
            )}
            {isRecommended && <span className="text-[10px] ml-1 text-accent">+</span>}
        </div>
    );
};

export default SkillTag;
