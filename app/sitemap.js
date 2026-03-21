export default function sitemap() {
  const b = 'https://innovixstudio.com'
  return [
    { url:b,             lastModified:new Date(), changeFrequency:'monthly', priority:1   },
    { url:`${b}/services`,lastModified:new Date(), changeFrequency:'monthly', priority:0.9 },
    { url:`${b}/about`,  lastModified:new Date(), changeFrequency:'monthly', priority:0.8 },
  ]
}
