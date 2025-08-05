import { useEffect, useState } from "react";
import { addLink, deleteLink, getLinks, update } from '../Crud/Crud'
import type { Links } from "../Links/Links";
import styles from './UI.module.css'
import { HashLink } from 'react-router-hash-link';

const UI = () => {
    const [title, setTitle] = useState('');
    const [link, setLink] = useState('');
    const [description, setDescription] = useState('');
    const [tags, setTags] = useState('');
    const [links, setLinks] = useState<Links[]>([])
    const [search, setSearch] = useState('')
    const [searchFilter, setSearchFiltered] = useState<Links[]>([])
    const [isEdit, setIsEdit] = useState(false)

    useEffect(() => {
        setLinks(getLinks());
        console.log(getLinks())
    }, [])



    const handleAdd = () => {
        if (!title || !link || !description) return alert('Please Fill In The Required Filled')


        const existlink = links.some(existing => existing.link === link)
        const existTitile = links.some(existing => existing.title === title)

        if (existlink || existTitile) {
            alert("This Link/Title already exist")
        } else {
            addLink({ title, link, description, tags })
        }

        setLinks(getLinks())
        setTitle('')
        setDescription('');
        setLink('')
        setTags('')

    }
    


    const handleUpdate = () => {
        update(title, { title, description, link, tags })
        setLinks(getLinks())
        setIsEdit(false)
        setTitle('')
        setDescription('');
        setLink('')
        setTags('')
    }

    const Clear = () => {
        setIsEdit(false)
        setTitle('')
        setDescription('');
        setLink('')
        setTags('')
    }


    const handleEdit = (links: Links) => {
        setIsEdit(true)
        setLink(links.link);
        setTags(links.tags);
        setDescription(links.description);
        setTitle(links.title);


    }

    useEffect(() => {

        const searchTerm = search.toLocaleLowerCase();

        const results = links.filter(link => {
            const linksearch = link.title.toLowerCase().includes(searchTerm);
            const tagmatch = link.tags.split(',').map(tags => tags.trim().toLowerCase()).some(tags => tags.includes(searchTerm))

            return linksearch || tagmatch

        });


        setSearchFiltered(results)
    }, [search, links]);

    const handleDelete = (title: string) => {
        deleteLink(title);
        setLinks(getLinks())
    }

    return (
        <div className={styles.linkcontainer}>
            <div className={styles.left_container}>
                <div className={styles.top_container}>
                    <span><h2>Links Vault</h2></span>
                    <span><input type="text" placeholder="Title/Search" onChange={(e => setSearch(e.target.value))} value={search} /></span>
                </div>

                <div className={styles.links}>
                    <ul>
                        {(search ? searchFilter : links).map((I, index) => (
                            <li key={index}>
                                <div className={styles.link_list}>
                                    <div>
                                        <a
                                            href={I.link.startsWith("http") ? I.link : `https://${I.link}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {I.link}
                                        </a>

                                        <strong>{I.title}</strong>
                                        <span>Tag:{I.tags}</span>
                                    </div>
                                    <div>
                                        <button onClick={() => handleEdit(I)}>Edit</button>
                                        <button onClick={() => handleDelete(I.title)}>Delete</button>
                                    </div>
                                </div>

                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            <div className={styles.right_link}>
                <input type="text" value={title} placeholder="Title" onChange={(e => setTitle(e.target.value))} />
                <input type="text" value={link} placeholder="Link" onChange={(e => setLink(e.target.value))} />
                <input type="text" value={description} placeholder="Description" onChange={(e => setDescription(e.target.value))} />
                <input type="text" value={tags} placeholder="Separate by comma" onChange={(e => setTags(e.target.value))} />
                {isEdit ? <button onClick={handleUpdate}>Update</button> : <button onClick={handleAdd}>Add New Link</button>}
                <button onClick={Clear}>Clear</button>
            </div>
        </div>
    )
}

export default UI;