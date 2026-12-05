

export default class StructOfArrays {
    /**
     * Creates a struct of arrays
     * @param {number} length - Fixed length for all arrays
     * @param {*} defaultValue - Value to prepopulate arrays with
     */
    constructor(length, columnNames=undefined, defaultValue=null, messenger=null) {
        this.length = length;
        this.defaultValue = defaultValue;
        this.columns = {};
        const columns = this.columns
        this.columnNames = {};
        this.pointers = {next:0,current:-1}
        // Create a dynamic Record class
        const self = this;
        this.Record = class {
            constructor(index) {
                this.index = index;
            }

            toObject(){
                const obj = {}
                for(const columnName in columns){
                    const column = columns[columnName]
                    obj[columnName] = column[this.index]
                }
                return obj
            }
        };
        
        this.records = new Array(length).fill(null)
        
        for(let i = 0; i < length; i++){
            this.records[i] = new this.Record(i)
        }

        if(columnNames!==undefined){
            for(const columnName in columnNames){
                const columnData = columnNames[columnName]
                this.addColumn(columnName,null,columnData)
            }
        }
    }

    set next(next){
        this.pointers.next = next
    }

    get next(){
        return this.pointers.next
    }

    set current(current){
        this.pointers.current = current
    }

    get current(){
        return this.pointers.current
    }

    getPointers(){
        return pointers
    }

    setPointers(pointers){
        this.pointers = pointers
    }

    /**
     * Adds a new array with the specified name
     * @param {string} name - Name of the array
     * @returns {Array} The newly created array
     */
    addColumn(name,column=null, defaultValue=this.defaultValue) {
        this.columnNames[name]=defaultValue
        this.columns[name] = column===null?new Array(this.length).fill(defaultValue):column;
        const array=this.columns[name]
        // Update the prototype for this.Record
        Object.defineProperty(this.Record.prototype, name, {
            get: function() {
                return array[this.index];
            },
            set: function(value) { 
                array[this.index] = value;
            },
            enumerable: true
        });

        return this.columns[name];
    }

    getColumns(){
        return this.columns
    }

    /**
     * Gets an item from a specific array at an index
     * @param {string} arrayName - Name of the array
     * @param {number} index - Index in the array
     * @returns {*} The item at the specified index
     */
    getItem(arrayName, index) {
        if (!(arrayName in this.columns)) {
            throw new Error(`Array "${arrayName}" does not exist`);
        }
        if (index < 0 || index >= this.length) {
            throw new Error(`Index ${index} out of bounds [0, ${this.length - 1}]`);
        }
        return this.columns[arrayName][index];
    }

    /**
     * Sets an item in a specific array at an index
     * @param {string} arrayName - Name of the array
     * @param {number} index - Index in the array
     * @param {*} value - Value to set
     */
    setItem(arrayName, index, value) {
        if (!(arrayName in this.columns)) {
            throw new Error(`Array "${arrayName}" does not exist`);
        }
        if (index < 0 || index >= this.length) {
            throw new Error(`Index ${index} out of bounds [0, ${this.length - 1}]`);
        }
        this.columns[arrayName][index] = value;
    }

    /**
     * Gets an entire row (item from each array at a specific index)
     * @param {number} index - Index for the row
     * @returns {Object} Object with array names as keys and values at that index
     */
    getRow(index) {
        return this.records[index]
    }

    /**
     * Gets a row as a plain JavaScript object (shallow clone)
     * @param {number} index - Index of the row
     * @returns {Object} Plain object with column names as keys and values at the index
     */
    getRowAsStruct(index) {
        if (index < 0 || index >= this.length) {
            throw new Error(`Index ${index} out of bounds [0, ${this.length - 1}]`);
        }
        const obj = {};
        for (const columnName in this.columns) {
            obj[columnName] = this.columns[columnName][index];
        }
        return obj;
    }

    getNextRow(){
        let record = undefined
        if(this.pointers.next >= this.length){
            record = this.push()
        }else{
            record = this.records[this.pointers.next]
        }
        this.pointers.current++
        this.pointers.next++
        return record
    }

    splice(start, deleteCount = 0, ...items) {
        // Normalize start index
        if (start < 0) {
            start = Math.max(0, this.length + start);
        } else {
            start = Math.min(start, this.length);
        }

        // Normalize deleteCount
        deleteCount = Math.max(0, Math.min(deleteCount, this.length - start));

        // Remove elements from all columns
        for (const arrayName in this.columns) {
            this.columns[arrayName].splice(start, deleteCount, ...items.map((item, idx) => {
                return item[arrayName] ?? this.columnNames[arrayName];
            }));
        }

        // Rebuild records array with updated indices
        this.records.splice(start, deleteCount, ...items.map((_, idx) => {
            return new this.Record(start + idx);
        }));

        // Update all record indices after the splice point
        for (let i = start + items.length; i < this.records.length; i++) {
            this.records[i].index = i;
        }

        this.length = this.records.length;
        this.pointers.next -= deleteCount
        this.pointers.current -= deleteCount
        return this.records.slice(start, start + items.length);
    }

    reset(){
        this.pointers.current = -1
        this.pointers.next = 0
    }
    

    /**
     * Gets all arrays
     * @returns {Object} The arrays object
     */
    getArrays() {
        return this.columns;
    }

    /**
     * Checks if an array exists
     * @param {string} name - Name of the array
     * @returns {boolean} True if array exists
     */
    hasArray(name) {
        return name in this.columns;
    }

    /**
     * Gets list of all array names
     * @returns {Array} Array of array names
     */
    getArrayNames() {
        return Object.keys(this.columns);
    }

    /**
     * Adds a new row to the struct of arrays
     * @param {*} values - Optional object with initial values for the new row
     * @returns {Object} The newly created record
     */
    push(values = {}) {
        const newIndex = this.length;
        this.length++;
        
        // Add new element to all arrays
        for (const arrayName in this.columns) {
            this.columns[arrayName].push(values[arrayName] ?? this.columnNames[arrayName]);
        }
        this.records.push(new this.Record(newIndex));
        
        return this.records[newIndex];
    }

    forEach(callback) {
        for (let i = 0; i < this.records.length; i++) {
            callback(this.records[i], i);
        }
    }

    /**
     * Sets columns from an object, allowing deserialization
     * @param {Object} columnsData - Object with array names as keys and arrays as values
     */
    setColumns(columnsData,defaultValueData) {
        for (const name in columnsData) {
            if (!Array.isArray(columnsData[name])) {
                throw new Error(`Column "${name}" must be an array`);
            }
            if (columnsData[name].length !== this.length) {
                throw new Error(`Column "${name}" length ${columnsData[name].length} does not match struct length ${this.length}`);
            }
            this.addColumn(name,columnsData[name],defaultValueData[name]);
        }
    }

    /**
     * Converts the struct of arrays into an array of objects
     * @param {Array<string>} selectedColumns - Optional array of column names to include. If not provided, all columns are included
     * @returns {Array<Object>} Array of objects where each object represents a row
     */
    toArrayOfStructs(selectedColumns = null,iterateTo = "length") {
        const columns = selectedColumns || this.getArrayNames();
        const result = [];
        for (let i = 0; i < this[iterateTo]; i++) {
            const obj = {};
            for (const columnName of columns) {
                if (!this.hasArray(columnName)) {
                    throw new Error(`Column "${columnName}" does not exist`);
                }
                obj[columnName] = this.columns[columnName][i];
            }
            result.push(obj);
        }
        return result;
    }

    clone() {
        const cloned = new StructOfArrays(this.length, this.defaultValue);
        const columnsCopy = {};
        for (const name in this.columns) {
            columnsCopy[name] = [...this.columns[name]];
        }
        cloned.setColumns(columnsCopy, this.columnNames);
        cloned.next = this.pointers.next;
        cloned.current = this.pointers.current;
        return cloned;
    }

    /**
     * Overwrites this StructOfArrays with the contents of another StructOfArrays.
     * Columns must match. Adjusts length and pointers as needed.
     * Optimized for tight loop usage.
     * @param {StructOfArrays} other - The StructOfArrays to copy from
     */
    overwrite(other) {
        // Assume columns match for tight loop usage (skip checks for performance)
        const cols = this.getArrayNames();
        const otherLen = other.length;
        const thisLen = this.length;

        // Grow this struct if needed
        if (otherLen > thisLen) {
            const growBy = otherLen - thisLen;
            for (let i = 0; i < growBy; i++) this.push();
        }

        // Copy data for each column
        for (let c = 0; c < cols.length; c++) {
            const col = cols[c];
            const src = other.columns[col];
            const dst = this.columns[col];
            // Fast copy for matching length
            for (let i = 0; i < otherLen; i++) dst[i] = src[i];
            // Fill excess with default if this is longer
            const def = this.columnNames[col];
            for (let i = otherLen; i < thisLen; i++) dst[i] = def;
        }

        // Copy pointers
        this.pointers.next = other.pointers.next;
        this.pointers.current = other.pointers.current;
    }

    /**
     * Writes a StructOfArrays to session storage
     * @param {string} key - The session storage key
     */
    writeToSessionStorage(key) {
        const data = {
            length: this.length,
            columns: this.columns,
            columnNames: this.columnNames,
            pointers: this.pointers
        };
        sessionStorage.setItem(key, JSON.stringify(data));
    }

    /**
     * Reads a StructOfArrays from session storage and creates a new instance
     * @param {string} key - The session storage key
     * @returns {StructOfArrays} New instance populated with the data from session storage
     */
    static readFromSessionStorage(key) {
        const data = JSON.parse(sessionStorage.getItem(key));
        
        const soa = new StructOfArrays(data.length, data.columnNames);
        soa.columns = data.columns;
        soa.pointers = data.pointers;
        
        return soa;
    }

    writeToFile(path){
        
        const data = {
            length: this.length,
            columns: this.columns,
            columnNames: this.columnNames,
            pointers: this.pointers
        };
        fs.writeFileSync(path, JSON.stringify(data, null, 2));
    }

    /**
     * Reads a StructOfArrays from a file created by writeToFile
     * @param {string} path - File path to read from
     * @returns {StructOfArrays} New instance populated with the data from file
     */
    static readFromFile(path) {
        const fileContent = fs.readFileSync(path, 'utf-8');
        const data = JSON.parse(fileContent);
        
        const soa = new StructOfArrays(data.length, data.columnNames);
        soa.columns = data.columns;
        soa.pointers = data.pointers;
        
        return soa;
    }

    /**
     * Creates a StructOfArrays from an array of objects
     * @param {Array<Object>} arrayOfObjects - Array of objects to convert
     * @returns {StructOfArrays} New instance populated with the data
     */
    static fromArrayOfStructs(arrayOfObjects) {
        if (!Array.isArray(arrayOfObjects) || arrayOfObjects.length === 0) {
            throw new Error('Input must be a non-empty array of objects');
        }

        const length = arrayOfObjects.length;
        const soa = new StructOfArrays(length);
        
        // Get all unique keys from the objects
        const keys = new Set();
        arrayOfObjects.forEach(obj => {
            Object.keys(obj).forEach(key => keys.add(key));
        });
        
        // Create columns and populate with data
        for (const key of keys) {
            const column = arrayOfObjects.map(obj => obj[key] ?? null);
            soa.addColumn(key, column);
        }
        
        return soa;
    }



    /**
     * Creates a StructOfArrays from an object of arrays
     * @param {Object} structOfArrays - Object with array names as keys and arrays as values
     * @returns {StructOfArrays} New instance populated with the data
     */
    static fromStructOfArrays(structOfArrays) {
        if (typeof structOfArrays !== 'object' || structOfArrays === null) {
            throw new Error('Input must be an object');
        }

        const entries = Object.entries(structOfArrays);
        if (entries.length === 0) {
            throw new Error('Input object must contain at least one array');
        }

        const length = entries[0][1].length;
        const soa = new StructOfArrays(length);
        
        // Validate all arrays have the same length and add columns
        for (const [name, array] of entries) {
            if (!Array.isArray(array)) {
                throw new Error(`Property "${name}" must be an array`);
            }
            if (array.length !== length) {
                throw new Error(`Array "${name}" length ${array.length} does not match expected length ${length}`);
            }
            soa.addColumn(name, array);
        }
        
        return soa;
    }

    
}
