interface Props {
    page: number;
    hasNext: boolean;
    hasPrev: boolean;
    onNext: () => void;
    onPrev: () => void;
}

const Pagination = ({ page, hasNext, hasPrev, onNext, onPrev }: Props) => {
    return (
        <div className="flex items-center justify-center gap-4 py-8">

            <button
                onClick={onPrev}
                disabled={!hasPrev}
                className="px-4 py-2 text-sm bg-white/10 rounded-full disabled:opacity-30 hover:bg-white/20 transition"
            >
                ← Prev
            </button>

            <span className="text-sm text-gray-400">
                Page {page}
            </span>

            <button
                onClick={onNext}
                disabled={!hasNext}
                className="px-4 py-2 text-sm bg-white/10 rounded-full disabled:opacity-30 hover:bg-white/20 transition"
            >
                Next →
            </button>

        </div>
    );
};

export default Pagination;