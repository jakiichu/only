interface IPaginationProps {
    className?: string;
    currentItem?: number;
    paginationMaxItem: number;
    onClick: (index: number) => void;
}

export type {
    IPaginationProps
}
