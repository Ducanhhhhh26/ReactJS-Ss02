function dateNow(date){
    let dateObj = date.getDate().toString().padStart(2, '0');
    let monthObj = (date.getMonth()+1) .toString().padStart(2, '0');
    let yearObj = date.getYear() .toString().padStart(4, '0');
    return `${dateObj}/${monthObj}/${yearObj}`;
}
export default dateNow;