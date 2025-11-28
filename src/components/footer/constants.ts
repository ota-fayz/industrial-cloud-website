import {FaLinkedinIn} from 'react-icons/fa'
import {FaYoutube} from 'react-icons/fa'
import {FaFacebook} from 'react-icons/fa'
import {FaInstagram} from 'react-icons/fa'


export const LINKS = [
    {
        label: 'Products & Services',
        pages: [
            {
                title: 'AgileFactory',
                link: 'https://agilefactory.it/',
                newTab: true
            },
            {
                title: 'Indo.Cloud',
                link: 'https://indo.cloud/',
                newTab: true
            },
            {
                title: 'Connect4i',
                link: 'https://connect4i.com',
                newTab: true
            }
        ]

    }
]

export const SOCIALS = [
    {href: 'https://www.linkedin.com/company/industrial-cloud/', Icon: FaLinkedinIn},
    {href: 'https://www.youtube.com/channel/UCSRCoKlrs1HkpGDYrLNK-9Q', Icon: FaYoutube},
    {href: 'https://www.facebook.com/industrialcloudsrl?locale=it_IT', Icon: FaFacebook},
    {href: 'https://www.instagram.com/industrialcloud/?igshid=NGVhN2U2NjQ0Yg%3D%3D', Icon: FaInstagram}
]