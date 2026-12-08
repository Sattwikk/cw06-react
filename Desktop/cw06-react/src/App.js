import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';
import './App.css';

// Produce data: each record has a unique name and a type of Fruit or Vegetable.
const produce = [
    { name: 'Apple', type: 'Fruit' },
    { name: 'Pineapple', type: 'Fruit' },
    { name: 'Banana', type: 'Fruit' },
    { name: 'Pear', type: 'Fruit' },
    { name: 'Strawberry', type: 'Fruit' },
    { name: 'Orange', type: 'Fruit' },
    { name: 'Lettuce', type: 'Vegetable' },
    { name: 'Cucumber', type: 'Vegetable' },
    { name: 'Eggplant', type: 'Vegetable' },
    { name: 'Squash', type: 'Vegetable' },
    { name: 'Bell pepper', type: 'Vegetable' },
    { name: 'Onion', type: 'Vegetable' }
];

/**
 * App
 * Root component: composes HelloWorld, Counter, and FilteredList and
 * passes the produce array to FilteredList through the items prop.
 */
class App extends Component {
    render() {
        return (
            <div className="App">
                <main className="app-shell">
                    <HelloWorld />
                    <div className="app-grid">
                        <Counter />
                        <FilteredList items={produce} />
                    </div>
                </main>
                <footer className="app-footer">CW-06 · JavaScript - React</footer>
            </div>
        );
    }
}

export default App;
