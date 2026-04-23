

const Home = ({ onShowSum, onShowCalculator }) => {
    return (
        <div>
            <h1>Welcome</h1>
            <p>Select an option to continue</p>

            <button onClick={onShowSum}>
                Sum of Two Numbers
            </button>

            <button className="secondary" onClick={onShowCalculator}>
                Open Calculator
            </button>
        </div>
    );
};

export default Home;



