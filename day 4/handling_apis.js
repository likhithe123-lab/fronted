let url="https://jsonplaceholder.typicode.com/posts";
const getWithFetch=async()=>
{
    const res=await fetch(url);
    
    if(!res.ok)
    {
        console.error("failed to fetch the response");
        return ;
    }
    const response=await res.json();
    console.log(response);
   // console.log(res);
};
getWithFetch();