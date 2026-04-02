function castVote(candidate) {
    let voteCount = {
        alice: 45,
        bob: 30,
        charlie: 34,
        invalid: 0
    };

    switch(candidate.toLowerCase()) {
        case 'alice':
            voteCount.alice++;
            console.log(`Vote cast for Alice. Total: ${voteCount.alice}`);
            break;
        case 'bob':
            voteCount.bob++;
            console.log(`Vote cast for Bob. Total: ${voteCount.bob}`);
            break;
        case 'charlie':
            voteCount.charlie++;
            console.log(`Vote cast for Charlie. Total: ${voteCount.charlie}`);
            break;
        default:
            voteCount.invalid++;
            console.log(`Invalid vote. Total invalid: ${voteCount.invalid}`);
    }

    return voteCount;
}

castVote('alice');
castVote('bob');
castVote('charlie');
castVote('alice');
castVote('unknown');