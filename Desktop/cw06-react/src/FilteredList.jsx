import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

// Dropdown labels shown to the user, keyed by the data value stored in state.
const TYPE_LABELS = {
    All: 'All',
    Fruit: 'Fruit',
    Vegetable: 'Vegetables'
};

/**
 * FilteredList
 * Owns the search text and the selected type in state, then passes only
 * the matching items down to List. An item is shown when the search
 * matches AND the type matches; "All" bypasses only the type check.
 */
class FilteredList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            search: '',
            type: 'All'
        };
    }

    // Update the search text as the user types.
    onSearch = event => {
        this.setState({ search: event.target.value });
    };

    // react-bootstrap 0.32 passes the selected MenuItem's eventKey first.
    onSelectType = eventKey => {
        this.setState({ type: eventKey });
    };

    // Return search and type to their defaults (source array is never changed).
    onReset = () => {
        this.setState({ search: '', type: 'All' });
    };

    // Literal, case-insensitive substring search (no regular expressions,
    // so input such as "[" cannot crash) combined with the type filter.
    filterItem = item => {
        const query = this.state.search.trim().toLowerCase();
        const matchesSearch = item.name.toLowerCase().includes(query);
        const matchesType = this.state.type === 'All' || item.type === this.state.type;
        return matchesSearch && matchesType;
    };

    render() {
        const filteredItems = this.props.items.filter(this.filterItem);
        const total = this.props.items.length;
        const typeLabel = TYPE_LABELS[this.state.type];

        return (
            <section className="card filter-card">
                <h2>Produce Finder</h2>

                <div className="filter-controls">
                    <div className="search-group">
                        <label htmlFor="produce-search">Search by name</label>
                        <input
                            id="produce-search"
                            type="text"
                            className="search-input"
                            placeholder="e.g. app"
                            value={this.state.search}
                            onChange={this.onSearch}
                        />
                    </div>

                    <div className="type-group">
                        <span className="control-label" id="type-label">Filter by type</span>
                        <DropdownButton
                            id="type-dropdown"
                            aria-labelledby="type-label type-dropdown"
                            title={`Type: ${typeLabel}`}
                            onSelect={this.onSelectType}
                        >
                            <MenuItem eventKey="All" active={this.state.type === 'All'}>All</MenuItem>
                            <MenuItem eventKey="Fruit" active={this.state.type === 'Fruit'}>Fruit</MenuItem>
                            <MenuItem eventKey="Vegetable" active={this.state.type === 'Vegetable'}>Vegetables</MenuItem>
                        </DropdownButton>
                    </div>

                    <button type="button" className="btn-reset" onClick={this.onReset}>
                        Clear filters
                    </button>
                </div>

                {/* One polite live region: announces the result count, not every row */}
                <p className="results-status" role="status" aria-live="polite">
                    {filteredItems.length === 0
                        ? `No produce matches "${this.state.search.trim()}" in ${typeLabel}.`
                        : `Showing ${filteredItems.length} of ${total} items · Type: ${typeLabel}`}
                </p>

                <List items={filteredItems} />
            </section>
        );
    }
}

export default FilteredList;
