import { Store } from '@tanstack/react-store';

export const projectStore = new Store({
    projectId: "",
    projectName: "",
    reActive: false
});

export function setProjectId(id: string) {
    projectStore.setState((state) => ({
        ...state,
        projectId: id,
    }));
}

export function setProjectNameStore(name: string) {
    projectStore.setState((state) => ({
        ...state,
        projectName: name,
    }));
}

export function setProjectReActiveStore(re: boolean) {
    projectStore.setState((state) => ({
        ...state,
        reActive: re,
    }));
}