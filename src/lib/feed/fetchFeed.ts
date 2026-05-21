import { XMLParser, ProcessEntitiesOptions } from "fast-xml-parser";
type RSSFeed = {
  channel: {
    title: string;
    link: string;
    description: string;
    item: RSSItem[];
  };
};

type RSSItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

export async function fetchFeed(feedURL: string): Promise<RSSFeed>{
    const response = await fetch(feedURL, {
        method: "GET",
        'headers': {
            'User-agent': 'gator'
        }
    })
    const result = await response.text()
    const parser = new XMLParser({processEntities:false})
    const obj = parser.parse(result)
    const feed = validateFeed(obj)
    return feed
}

//fetchFeed('https://www.wagslane.dev/index.xml')

function validateFeed(obj: any): RSSFeed{
    const {rss} = obj
    const {channel} = rss
    const {title,link, description, item} = channel
    let items = []

    if (!channel){
        throw new Error('channel field does not exist')
    }
    if (!title || typeof typeof title !== 'string'){
        throw new Error('title field does not exist')
    }
    if (!link || typeof link !== 'string'){
        throw new Error('link field does not exist')
    }
    if (!description || typeof description !== 'string'){
        throw new Error('description field does not exist')
    }

    if (item){
        if (Array.isArray(item)){

            item.forEach((item:any) => {
                const {title, link, description, pubDate} = item

                if (title && link && description && pubDate && typeof title === 'string' && typeof link === 'string' && typeof description === 'string' && typeof pubDate === 'string') {
                    items.push({title:title, link: link, description: description, pubDate:pubDate})
                }
            })
        } else if(typeof item === "object" && item !== null) {
            const {title, link, description, pubDate} = item

            if (title && link && description && pubDate && typeof title === 'string' && typeof link === 'string' && typeof description === 'string' && typeof pubDate === 'string') {
                items.push({title:title, link: link, description: description, pubDate:pubDate})
            }
        } else{
            items = []
        }
    }

    return {
        channel:{
            title: title,
            link: link,
            description: description,
            item: items
        }
    }
}