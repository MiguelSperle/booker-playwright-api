export type Tracker = {
    track: (id: number) => void;
    untrack: (id: number) => void;
};

export async function useTracker(
    use: (tracker: Tracker) => Promise<void>,
    cleanup: (id: number) => Promise<unknown>
) {
    const ids = new Set<number>();

    await use({
        track: (id) => { ids.add(id); },
        untrack: (id) => { ids.delete(id); }
    });

    for (const id of ids) {
        await cleanup(id);
    }
}