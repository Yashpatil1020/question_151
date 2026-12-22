var insertIntoBST = function(root, val) {
    if(root===null){
        return new TreeNode(val);
    }
    let curr=root;
    while(true){
        if(val>curr.val){
            if(curr.right===null){
                curr.right=new TreeNode(val);
                break;
            }
            curr=curr.right;
        }
        else{
            if(curr.left===null){
                curr.left=new TreeNode(val);
                break
            }
            curr=curr.left;
        }
    }
    return root;
};