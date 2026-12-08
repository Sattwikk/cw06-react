import React, { Component } from 'react';

/**
 * List
 * Presentational component: receives an array through the read-only
 * `items` prop and renders each name with map(). Produce names are
 * unique, so the name is a stable key.
 */
class List extends Component {
    render() {
        return (
            <ul className="produce-list">
                {this.props.items.map(item => (
                    <li key={item.name} className={`produce-item produce-${item.type.toLowerCase()}`}>
                        <span className="produce-name">{item.name}</span>
                        <span className="produce-tag">{item.type}</span>
                    </li>
                ))}
            </ul>
        );
    }
}

export default List;
