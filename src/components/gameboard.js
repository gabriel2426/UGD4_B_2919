import Card from './card';

export default function GameBoard({ cards, flippedCards, matchedCards, mismatchedCards, onFlip }) {
    return (
        <div className="bg-[#1e1e38]/40 p-8 rounded-[2.5rem] border border-white/5 shadow-2xl backdrop-blur-sm mt-2 mb-10">
            <div className="grid grid-cols-4 gap-4">
                {cards.map((card) => (
                    <Card
                        key={card.id}
                        icon={card.icon}
                        color={card.color}
                        isFlipped={flippedCards.includes(card.id) || matchedCards.includes(card.id)}
                        isWrong={mismatchedCards.includes(card.id)} // Status Salah
                        isMatched={matchedCards.includes(card.id)} // Status Benar
                        onClick={() => {
                            if (!flippedCards.includes(card.id) && !matchedCards.includes(card.id) && flippedCards.length < 2) {
                                onFlip(card.id);
                            }
                        }}
                    />
                ))}
            </div>
        </div>
    );
}