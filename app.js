// React component that tracks calories and exercise
function FitnessTracker() {
    const [calories, setCalories] = React.useState(0);
    const [burned, setBurned] = React.useState(0);

    const netCalories = calories - burned;

    function addFood(amount) {
        setCalories(calories + amount);
    }

    function burnCalories(amount) {
        setBurned(burned + amount);
    }

    function resetTracker() {
        setCalories(0);
        setBurned(0);
    }

    return (
        <div className={netCalories > 1800 ? "tracker-box warning" : "tracker-box good"}>
            <h3>Today’s Fitness Summary</h3>

            <p>Total Calories Eaten: {calories}</p>
            <p>Calories Burned: {burned}</p>
            <p>Net Calories: {netCalories}</p>

            <p className="message">
                {netCalories > 1800 ? "High calorie intake today!" : "Good balance today!"}
            </p>

            <button className="tracker-btn" onClick={() => addFood(70)}>Add Egg</button>
            <button className="tracker-btn" onClick={() => addFood(120)}>Add Roti</button>
            <button className="tracker-btn" onClick={() => addFood(150)}>Add Milk</button>
            <button className="tracker-btn" onClick={() => burnCalories(100)}>Burn 100 Calories</button>
            <button className="tracker-btn" onClick={resetTracker}>Reset</button>
        </div>
    );
}

const root = ReactDOM.createRoot(document.querySelector('#app'));
root.render(<FitnessTracker />);