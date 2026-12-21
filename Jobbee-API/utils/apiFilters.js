class APIFilters {
    constructor(query, queryStr){
        // console.log('query from the class:',query,'queryStr:', queryStr);
        
        this.query= query
        this.queryStr = queryStr
    }

    filter(){
        // console.log("query",this.queryStr);
        const queryCopy = {...this.queryStr}
        console.log('querycopy:',queryCopy)

        //remove fields from the query
        const removeFields = ['sort','fields',,'q','limit','page'];
        removeFields.forEach(el=> delete queryCopy[el]);

        //advnce filter using : lt. lte, gt, gte
        let queryStr= JSON.stringify(queryCopy);
        queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`)
        
        // console.log(queryStr);
        this.query = this.query.find(JSON.parse (queryStr));
        // console.log('this value return from the filter:',this);
        
        return this;
    }

    sort(){
        if(this.queryStr.sort){
            const sortBy = this.queryStr.sort.split(',').join(' ');
            // console.log(sortBy);
            
            this.query = this.query.sort(sortBy)
        }else{
            this.query= this.query.sort('-postingDate');
        }

        return this;
    }

    limitFields (){
        if(this.queryStr.fields){
            const fields = this.queryStr.fields.split(',').join(' ')
            this.query=this.query.select(fields);
        }else{
            this.query=this.query.select('-__v');
        }
        return this;
    }

    //pagination 
    pagination(){
        const page = parseInt(this.queryStr.page, 10) || 1
        const limit = parseInt(this.queryStr.limit,10) ||20
        const skipResults= (page-1)*limit;
        this.query = this.query.skip(skipResults).limit(limit);

        return this;
    }
}

module.exports = APIFilters