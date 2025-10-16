const componentImports = document.querySelectorAll("x-component")

for (let component of componentImports) {
    let componentPath = component.getAttribute('from')

    const componentsItems = document.querySelectorAll(
        component.getAttribute("name")
    )
    let response = await fetch(`${componentPath}`)
    let componentContent = await response.text()

    let componentProps = {}
    const propsRegex = /(\w+)=props:(\w+)/g;

    let match;
    while ((match = propsRegex.exec(componentContent)) !== null) {
        const [, attr, prop] = match;
        componentProps[attr] = prop;
    }


    for (let componentItem of componentsItems) {
        let content = componentContent
        const attributes = componentItem.getAttributeNames()
        
        attributes.forEach((attr) => {
            const attributeContent = componentItem.getAttribute(attr)
            content = content.replaceAll(`props:${attr}`,`"${attributeContent}"`)
        })
        console.log(content)
        componentItem.innerHTML = content


        console.log(componentItem.children)
    }

}