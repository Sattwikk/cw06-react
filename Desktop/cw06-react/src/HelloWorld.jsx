import React, { Component } from 'react';

/**
 * HelloWorld
 * A small, reusable class component that displays a greeting with JSX.
 */
class HelloWorld extends Component {
    render() {
        return (
            <section className="card hello-card">
                <h1>Hello World!</h1>
                <p className="subtitle">CW-06 · React fundamentals</p>
            </section>
        );
    }
}

export default HelloWorld;
