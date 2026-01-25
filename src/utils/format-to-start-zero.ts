const formatToStartZero = (item: number) => {
    return item < 9 ? `0${item}` : item;
}

export {formatToStartZero}
