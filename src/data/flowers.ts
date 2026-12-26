export type Category = 'bouquet' | 'basket' | 'plant';

export interface Flower {
    category: Category;
    name: string;
    description: string;
    price: string;
    image: string;
    alt: string;
}

export const flowers: Flower[] = [
    {
        category: 'bouquet',
        name: '[꽃다발 이름]',
        description: '[사용한 꽃, 어울리는 자리]',
        price: '[가격]',
        image: '/images/bouquet.png',
        alt: '[꽃다발 사진 설명]',
    },
    {
        category: 'basket',
        name: '[꽃바구니 이름]',
        description: '[사용한 꽃, 어울리는 자리]',
        price: '[가격]',
        image: '/images/basket.png',
        alt: '[꽃바구니 사진 설명]',
    },
    {
        category: 'plant',
        name: '[화분 이름]',
        description: '[크기, 관리 방법]',
        price: '[가격]',
        image: '/images/plant.png',
        alt: '[화분 사진 설명]'
    },
]