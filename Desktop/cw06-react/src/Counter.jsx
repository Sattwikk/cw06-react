import React, { Component } from 'react';

/**
 * Counter
 * Owns a single piece of state (count) and updates it with setState().
 * The functional form of setState reads the latest pending value, so
 * repeated or batched clicks are never lost.
 */
class Counter extends Component {
    constructor(props) {
        super(props);
        this.state = { count: 0 };
    }

    increment = () => {
        this.setState(previous => ({ count: previous.count + 1 }));
    };

    render() {
        return (
            <section className="card counter-card">
                <h2>Counter</h2>
                <p className="count-display" aria-live="polite">
                    Count: <span className="count-value">{this.state.count}</span>
                </p>
                <button type="button" className="btn-primary-custom" onClick={this.increment}>
                    Increment
                </button>
            </section>
        );
    }
}

export default Counter;
