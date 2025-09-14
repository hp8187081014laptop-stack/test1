let studetn = [
    {
        id: 1,
        names: "axmat",
        age: 16,
        surname: 'Qahrmanov',
        Image: 'https://funny.klev.club/smeh/uploads/posts/2024-05/funny-klev-club-n97c-p-smeshnie-kartinki-chuchelo-volka-1.jpg',
    pasword: 787735,
        login: 'axmat123'
    },
    {
        id: 2,
        names: "Kozim",
        age: 13,
        surname: 'Nigmatullaev',
        Image: 'https://avatars.mds.yandex.net/i?id=efa4abe2ebebff90fedc3f59a67c6dfa_l-4593530-images-thumbs&ref=rim&n=13&w=1080&h=1080',
        pasword: 54354,
        login: 'Kozim123'
    },
    {
        id: 3,
        names: "Jiyan",
        age: 13,
        surname: 'Jiyanovich',
        Image: 'https://i.ytimg.com/vi/dWyn9tfclUM/maxresdefault.jpg',
        pasword: 77777,
        login: 'jjj'
    },
    {
        id: 4,
        names: "AnimeOka",
        age: 13,
        surname: 'Hent7788',
        Image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYk1k3b2X8u0v7jv1nGmLZtW8gXc1x4J6z4Q&usqp=CAU',
        pasword: 233441,
        login: 'yamateKutasay'
    },
    {
        id: 5,
        names: "karisBobo",
        age: 13,
        surname: 'Yaponovich',
        Image: 'https://ornella.club/uploads/posts/2023-05/30763/1684933775_ornella-club-p-kot-s-tupoi-mordoi-krasivo-8.jpghttps://st3.depositphotos.com/7863750/14828/i/1600/depositphotos_148282963-stock-photo-bad-cat-broke-a-bottle.jpg',
        pasword: 44412,
        login: 'karisBobo123'
    },
    {
        id: 6,
        names: "Echki",
        age: 13,
        surname: 'Elkayev',
        Image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGZtdVQww5iohGUDp40MaaxrTRjDvnouCL4g&s',
        pasword: 5324,
        login: 'Echki123'
    },
    {
        id: 7,
        names: "Echki",
        age: 13,
        surname: 'Elkayev',
        Image: 'https://fotkiflo.ru/wp-content/uploads/tupoi-kot-2-3.webp',
        pasword: 23454,
        login: 'Echki123'
    },
];

let contend = document.querySelector('.contend');

let log = prompt('Login kiriting');
let pas = +prompt('Parolni kiriting');

let topildi = false;

studetn.forEach((e) => {
    if (pas === e.pasword && log === e.login) {
        topildi = true;
        contend.innerHTML = `
            <img src="${e.Image}" alt="${e.names}" style="width: 500px;">
        `;
    }
});

if (!topildi) {
    alert('Lgin yoki parol notigri')
}
