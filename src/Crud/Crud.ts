import type { Links } from "../Links/Links";

const key="LinkVault";

export const getLinks=():Links[] =>{
 const data = localStorage.getItem(key)
 return data ? JSON.parse(data) : [];
}

export const addLink=(newLink:Links):void=>{
  const current = getLinks();
  current.push(newLink);
  localStorage.setItem(key, JSON.stringify(current))
}


export const deleteLink=(title:string)=>{
  const links = getLinks();
  const deleted = links.filter(link=> link.title !== title);
  return localStorage.setItem(key, JSON.stringify(deleted))
}

export const update=(title:string, updatedFieldss: Partial<Links>)=>{
  const newLink = getLinks();
  const updatedLink = newLink.map(link=> link.title === title ? {...newLink, ...updatedFieldss } : link)
  localStorage.setItem(key, JSON.stringify(updatedLink));
  return updatedLink;
}
