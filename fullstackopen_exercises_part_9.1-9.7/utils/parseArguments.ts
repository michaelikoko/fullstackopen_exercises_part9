function parseArguments(args: Array<string>): Array<number> {
    const array: Array<number> = [];
    if (args.length < 3) throw new Error('At least one numeric argument should be provided');
    for (let i=2; i<args.length; i++) {
        const arrayValue: number = Number(args[i]);
        if (!isNaN(arrayValue)) array.push(arrayValue);
        else throw new Error(`Provided argument '${args[i]}' is not a number`);
    }
    return array;
}

export default parseArguments;